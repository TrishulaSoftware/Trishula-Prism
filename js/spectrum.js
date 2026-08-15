class SpectrumEngine {
  constructor() {
    this.endpoint = 'http://localhost:11434';
    this.timeout = 120000;
    this.controllers = new Map();
  }

  abort() {
    for (const [id, controller] of this.controllers.entries()) {
      controller.abort();
    }
    this.controllers.clear();
  }

  _buildMessages(query, modelId = null) {
    return [
      { role: 'system', content: 'You are a sovereign intelligence. Provide direct, precise, and highly analytical answers. Show your reasoning when necessary.' },
      { role: 'user', content: query }
    ];
  }

  async _queryModel(modelId, query, params, onChunk, signal) {
    const startTime = Date.now();
    let text = '';
    let tokensEst = 0;

    const messages = this._buildMessages(query, modelId);

    try {
      const response = await fetch(`${this.endpoint}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: modelId,
          messages: messages,
          stream: true,
          ...params
        }),
        signal
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        
        buffer = lines.pop(); // Keep incomplete line
        
        for (const line of lines) {
          if (line.trim() === '') continue;
          
          try {
            const data = JSON.parse(line);
            if (data.message && data.message.content) {
              const chunk = data.message.content;
              text += chunk;
              tokensEst += 1;
              if (onChunk) onChunk(modelId, chunk);
            }
          } catch (e) {
            // Ignore incomplete JSON
          }
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        text += '\n\n[Request Aborted]';
      } else {
        text += `\n\n[Error: ${error.message}]`;
      }
    }

    const latencyMs = Date.now() - startTime;
    return { text, latencyMs, tokensEst };
  }

  score(text, latencyMs, query) {
    let score = 0;

    // Specificity (0-25): count proper nouns/numbers/entities
    const specificityRegex = /[A-Z][a-z]+|\b\d+\b/g;
    const specificityMatches = text.match(specificityRegex) || [];
    const specificityScore = Math.min(25, specificityMatches.length * 0.5);
    score += specificityScore;

    // Coherence (0-20): avg sentence length variance analysis
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 0);
    let coherenceScore = 0;
    if (sentences.length > 1) {
      const lengths = sentences.map(s => s.split(' ').length);
      const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
      const variance = lengths.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / lengths.length;
      coherenceScore = Math.max(0, 20 - (variance * 0.1));
    } else if (sentences.length === 1) {
      coherenceScore = 10;
    }
    score += coherenceScore;

    // Confidence (0-20): invert count of hedging words
    const hedges = ['maybe', 'perhaps', 'might', 'could be', 'i think', 'i believe', 'approximately', 'unclear', 'not sure', 'possibly'];
    let hedgeCount = 0;
    const lowerText = text.toLowerCase();
    for (const hedge of hedges) {
      const regex = new RegExp(`\\b${hedge}\\b`, 'g');
      const matches = lowerText.match(regex);
      if (matches) hedgeCount += matches.length;
    }
    const confidenceScore = Math.max(0, 20 - (hedgeCount * 2));
    score += confidenceScore;

    // Length (0-20): sigmoid peaking at 150-350 words, penalize <30 or >600
    const wordCount = text.split(/\s+/).length;
    let lengthScore = 0;
    if (wordCount < 30 || wordCount > 600) {
      lengthScore = 0;
    } else {
      const diff = Math.abs(wordCount - 250);
      lengthScore = Math.max(0, 20 - (diff * 0.1));
    }
    score += lengthScore;

    // Latency (0-15)
    const latencyScore = 15 * (1 - Math.min(latencyMs, 60000) / 60000);
    score += latencyScore;

    return {
      total: Math.round(score),
      breakdown: { specificityScore, coherenceScore, confidenceScore, lengthScore, latencyScore }
    };
  }

  rankResults(results) {
    const ranked = [...results].sort((a, b) => b.scoreResult.total - a.scoreResult.total);
    ranked.forEach((res, index) => {
      res.rank = index + 1;
      res.isWinner = index === 0;
    });
    return ranked;
  }

  async race(query, models, calibration = {}, callbacks = {}) {
    this.abort();
    const { onChunk, onScore, onComplete } = callbacks;

    const promises = models.map(async (modelId) => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);
      this.controllers.set(modelId, controller);

      const params = calibration[modelId] || {};
      const result = await this._queryModel(modelId, query, params, onChunk, controller.signal);
      
      clearTimeout(timeoutId);
      this.controllers.delete(modelId);

      const scoreResult = this.score(result.text, result.latencyMs, query);
      if (onScore) onScore(modelId, scoreResult.total);

      return {
        modelId,
        ...result,
        scoreResult
      };
    });

    const settled = await Promise.allSettled(promises);
    const results = settled.filter(r => r.status === 'fulfilled').map(r => r.value);
    const ranked = this.rankResults(results);

    if (onComplete) onComplete(ranked);
    return ranked;
  }
}

export default SpectrumEngine;
