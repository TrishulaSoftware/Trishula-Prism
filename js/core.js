// D:\Trishula-Infra\Project-Swarm\TrishulaPrism\js\core.js
// TrishulaPrism — Core Ollama Client
// MIT License | TrishulaSoftware

class TrishulaCore {
  constructor(endpoint = 'http://localhost:11434') {
    this.setEndpoint(endpoint);
  }

  setEndpoint(url) {
    this.endpoint = url.endsWith('/') ? url.slice(0, -1) : url;
  }

  getEndpoint() {
    return this.endpoint;
  }

  async ping() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const start = Date.now();
    try {
      const response = await fetch(`${this.endpoint}/api/tags`, {
        signal: controller.signal
      });
      clearTimeout(timeout);
      return { online: response.ok, latencyMs: Date.now() - start };
    } catch (error) {
      clearTimeout(timeout);
      return { online: false, latencyMs: Date.now() - start };
    }
  }

  async discoverModels() {
    const response = await fetch(`${this.endpoint}/api/tags`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    
    const detectType = (name) => {
      const lowerName = name.toLowerCase();
      if (lowerName.includes('embed')) return 'embed';
      if (lowerName.includes('code')) return 'code';
      if (lowerName.includes('r1') || lowerName.includes('deepseek') || lowerName.includes('reason')) return 'reason';
      return 'general';
    };

    const models = data.models.map(model => ({
      id: model.name,
      name: model.name,
      size: model.size,
      sizeGB: (model.size / 1e9).toFixed(1),
      family: model.details?.family || 'unknown',
      type: detectType(model.name)
    }));

    models.sort((a, b) => {
      if (a.type === 'embed' && b.type !== 'embed') return -1;
      if (a.type !== 'embed' && b.type === 'embed') return 1;
      return a.size - b.size;
    });

    return models;
  }

  async query(model, messages, params = {}, onChunk = null, signal = null) {
    const start = Date.now();
    let text = '';
    
    const requestBody = {
      model: model,
      messages: messages,
      stream: true,
      temperature: params.temperature ?? 0.7,
      top_p: params.top_p ?? 0.9,
      max_tokens: params.max_tokens ?? 4096
    };

    try {
      const response = await fetch(`${this.endpoint}/v1/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
        signal: signal
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') continue;
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.choices && parsed.choices[0] && parsed.choices[0].delta && parsed.choices[0].delta.content) {
                const content = parsed.choices[0].delta.content;
                text += content;
                if (onChunk) onChunk(content);
              }
            } catch (e) {
              // Ignore parse errors
            }
          }
        }
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        throw error;
      }
    }

    return {
      text,
      latencyMs: Date.now() - start,
      tokensEst: Math.round(text.length / 4)
    };
  }

  async queryOnce(model, prompt, params = {}) {
    const start = Date.now();
    const requestBody = {
      model: model,
      messages: [{ role: 'user', content: prompt }],
      stream: false,
      temperature: params.temperature ?? 0.7,
      top_p: params.top_p ?? 0.9,
      max_tokens: params.max_tokens ?? 4096
    };

    const response = await fetch(`${this.endpoint}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      text: data.choices && data.choices[0] ? data.choices[0].message.content : '',
      latencyMs: Date.now() - start
    };
  }

  getModelColor(modelId) {
    const palette = ['#3b82f6','#f59e0b','#10b981','#8b5cf6','#ef4444','#06b6d4','#f97316','#ec4899'];
    let hash = 0;
    for (let i = 0; i < modelId.length; i++) {
      hash += modelId.charCodeAt(i);
    }
    return palette[hash % palette.length];
  }
}

export default TrishulaCore;

