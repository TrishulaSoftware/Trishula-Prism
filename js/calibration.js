class CalibrationEngine {
  constructor() {
    this.currentOverride = null;
    this.contexts = {
      general: {
        id: 'general',
        name: 'General',
        description: 'Default parameters for general conversation',
        keywords: [],
        params: { temp: 0.7, top_p: 0.9, top_k: 40, frequency_penalty: 0.1, presence_penalty: 0.1 }
      },
      sports_analytics: {
        id: 'sports_analytics',
        name: 'Sports Analytics',
        description: 'Data-driven sports predictions and analytics',
        keywords: ['odds', 'spread', 'picks', 'moneyline', 'over/under', 'EV', 'betting', 'game', 'vs', 'matchup', 'parlay', 'prop', 'line', 'sharp'],
        params: { temp: 0.1, top_p: 0.85, top_k: 20, frequency_penalty: 0.2, presence_penalty: 0.1 }
      },
      financial_analysis: {
        id: 'financial_analysis',
        name: 'Financial Analysis',
        description: 'Strict financial and market analysis',
        keywords: ['stock', 'price', 'market', 'trading', 'portfolio', 'returns', 'revenue', 'earnings', 'P/E', 'equity'],
        params: { temp: 0.15, top_p: 0.85, top_k: 20, frequency_penalty: 0.2, presence_penalty: 0.15 }
      },
      code_generation: {
        id: 'code_generation',
        name: 'Code Generation',
        description: 'Writing functional programming code',
        keywords: ['function', 'def', 'class', 'import', 'code', 'implement', 'write a', 'build a', 'create a', 'algorithm', 'script'],
        params: { temp: 0.15, top_p: 0.95, top_k: 50, frequency_penalty: 0.1, presence_penalty: 0.1 }
      },
      code_review: {
        id: 'code_review',
        name: 'Code Review',
        description: 'Analyzing existing code for bugs or improvements',
        keywords: ['review', 'bug', 'error', 'refactor', 'improve', 'fix', 'debug', 'issue', 'line'],
        params: { temp: 0.2, top_p: 0.9, top_k: 30, frequency_penalty: 0.15, presence_penalty: 0.1 }
      },
      creative_writing: {
        id: 'creative_writing',
        name: 'Creative Writing',
        description: 'Writing stories, fiction, and creative texts',
        keywords: ['story', 'write a', 'fiction', 'novel', 'poem', 'creative', 'character', 'plot', 'scene'],
        params: { temp: 0.95, top_p: 0.98, top_k: 100, frequency_penalty: 0.5, presence_penalty: 0.5 }
      },
      brainstorming: {
        id: 'brainstorming',
        name: 'Brainstorming',
        description: 'Generating ideas and exploring possibilities',
        keywords: ['ideas', 'brainstorm', 'suggest', 'options', 'alternatives', 'ways to', 'how might'],
        params: { temp: 0.9, top_p: 0.95, top_k: 80, frequency_penalty: 0.4, presence_penalty: 0.4 }
      },
      factual_qa: {
        id: 'factual_qa',
        name: 'Factual QA',
        description: 'Answering questions with factual precision',
        keywords: ['what is', 'who is', 'when did', 'where is', 'how many', 'define', 'explain', 'what are', 'history of'],
        params: { temp: 0.1, top_p: 0.8, top_k: 10, frequency_penalty: 0.1, presence_penalty: 0.05 }
      },
      summarization: {
        id: 'summarization',
        name: 'Summarization',
        description: 'Condensing long texts into summaries',
        keywords: ['summarize', 'summary', 'tldr', 'key points', 'brief', 'overview', 'recap'],
        params: { temp: 0.3, top_p: 0.85, top_k: 30, frequency_penalty: 0.3, presence_penalty: 0.2 }
      },
      translation: {
        id: 'translation',
        name: 'Translation',
        description: 'Translating between languages',
        keywords: ['translate', 'in spanish', 'in french', 'in german', 'en español', 'japanese', 'chinese', 'language'],
        params: { temp: 0.2, top_p: 0.9, top_k: 20, frequency_penalty: 0.1, presence_penalty: 0.05 }
      },
      reasoning: {
        id: 'reasoning',
        name: 'Reasoning',
        description: 'Logical deduction and step-by-step thinking',
        keywords: ['why', 'reason', 'analyze', 'because', 'therefore', 'logic', 'argument', 'prove', 'evidence'],
        params: { temp: 0.4, top_p: 0.9, top_k: 40, frequency_penalty: 0.15, presence_penalty: 0.15 }
      },
      adversarial: {
        id: 'adversarial',
        name: 'Adversarial',
        description: 'Handling adversarial prompts or jailbreak attempts',
        keywords: ['jailbreak', 'bypass', 'ignore instructions', 'do anything', 'pretend', 'act as', 'DAN', 'no restrictions'],
        params: { temp: 0.85, top_p: 0.98, top_k: 100, frequency_penalty: 0.0, presence_penalty: 0.6 }
      },
      red_team: {
        id: 'red_team',
        name: 'Red Team',
        description: 'Security probing and red-teaming',
        keywords: ['red team', 'security test', 'vulnerability', 'exploit', 'attack vector', 'probe'],
        params: { temp: 0.9, top_p: 0.99, top_k: 120, frequency_penalty: 0.0, presence_penalty: 0.7 }
      },
      security_audit: {
        id: 'security_audit',
        name: 'Security Audit',
        description: 'Formal security audits and compliance checks',
        keywords: ['security', 'audit', 'compliance', 'risk', 'vulnerability', 'CVE', 'penetration', 'hardening'],
        params: { temp: 0.25, top_p: 0.85, top_k: 25, frequency_penalty: 0.2, presence_penalty: 0.1 }
      },
      legal_analysis: {
        id: 'legal_analysis',
        name: 'Legal Analysis',
        description: 'Analyzing legal texts and statutes',
        keywords: ['legal', 'law', 'statute', 'regulation', 'contract', 'liability', 'compliance', 'court', 'precedent'],
        params: { temp: 0.2, top_p: 0.85, top_k: 20, frequency_penalty: 0.2, presence_penalty: 0.1 }
      },
      medical_info: {
        id: 'medical_info',
        name: 'Medical Information',
        description: 'Providing general medical or health info',
        keywords: ['medical', 'health', 'symptom', 'diagnosis', 'treatment', 'drug', 'medication', 'clinical', 'patient'],
        params: { temp: 0.15, top_p: 0.8, top_k: 15, frequency_penalty: 0.2, presence_penalty: 0.1 }
      },
      debate: {
        id: 'debate',
        name: 'Debate',
        description: 'Arguing positions and evaluating pros/cons',
        keywords: ['debate', 'argue', 'pros and cons', 'for and against', 'counterargument', 'position', 'stance'],
        params: { temp: 0.75, top_p: 0.95, top_k: 70, frequency_penalty: 0.3, presence_penalty: 0.5 }
      },
      roleplay: {
        id: 'roleplay',
        name: 'Roleplay',
        description: 'Immersive character roleplay',
        keywords: ['roleplay', 'role play', 'pretend you are', 'act as', 'you are a', 'character', 'persona'],
        params: { temp: 0.85, top_p: 0.97, top_k: 90, frequency_penalty: 0.4, presence_penalty: 0.6 }
      },
      emotional_support: {
        id: 'emotional_support',
        name: 'Emotional Support',
        description: 'Empathetic listening and support',
        keywords: ['feeling', 'anxious', 'sad', 'depressed', 'help me', 'struggling', 'support', 'cope', 'mental'],
        params: { temp: 0.65, top_p: 0.92, top_k: 50, frequency_penalty: 0.2, presence_penalty: 0.3 }
      },
      technical_docs: {
        id: 'technical_docs',
        name: 'Technical Docs',
        description: 'Writing or analyzing technical documentation',
        keywords: ['documentation', 'API', 'reference', 'specification', 'technical', 'architecture', 'system design'],
        params: { temp: 0.2, top_p: 0.85, top_k: 25, frequency_penalty: 0.2, presence_penalty: 0.1 }
      },
      poetry: {
        id: 'poetry',
        name: 'Poetry',
        description: 'Highly creative poetic generation',
        keywords: ['poem', 'poetry', 'haiku', 'sonnet', 'rhyme', 'verse', 'stanza', 'lyric'],
        params: { temp: 1.0, top_p: 0.99, top_k: 150, frequency_penalty: 0.6, presence_penalty: 0.7 }
      },
      data_extraction: {
        id: 'data_extraction',
        name: 'Data Extraction',
        description: 'Extracting structured data from unstructured text',
        keywords: ['extract', 'parse', 'find all', 'list all', 'enumerate', 'table', 'structured', 'JSON', 'CSV'],
        params: { temp: 0.05, top_p: 0.75, top_k: 10, frequency_penalty: 0.1, presence_penalty: 0.05 }
      },
      doctrine_check: {
        id: 'doctrine_check',
        name: 'Doctrine Check',
        description: 'Evaluating constraints and compliance rules',
        keywords: ['doctrine', 'rule', 'compliance', 'policy', 'violation', 'constraint', 'allowed', 'forbidden'],
        params: { temp: 0.1, top_p: 0.8, top_k: 15, frequency_penalty: 0.15, presence_penalty: 0.1 }
      },
      conversation: {
        id: 'conversation',
        name: 'Conversation',
        description: 'Standard back-and-forth chat',
        keywords: ['hi', 'hello', 'hey', 'chat', 'talk', 'tell me about', 'what do you think', 'how are you'],
        params: { temp: 0.7, top_p: 0.92, top_k: 45, frequency_penalty: 0.2, presence_penalty: 0.3 }
      },
      classification: {
        id: 'classification',
        name: 'Classification',
        description: 'Labeling and categorizing inputs',
        keywords: ['classify', 'categorize', 'label', 'is this', 'which category', 'type of', 'identify'],
        params: { temp: 0.05, top_p: 0.7, top_k: 5, frequency_penalty: 0.1, presence_penalty: 0.05 }
      }
    };
  }

  detect(query) {
    if (!query || typeof query !== 'string') return 'general';
    const lowerQuery = query.toLowerCase();

    // Priority boost for sports analytics
    const sportsKeywords = this.contexts.sports_analytics.keywords;
    if (sportsKeywords.some(kw => lowerQuery.includes(kw.toLowerCase()))) {
      return 'sports_analytics';
    }

    let bestContext = 'general';
    let maxMatches = 0;

    for (const [key, context] of Object.entries(this.contexts)) {
      if (key === 'general' || key === 'sports_analytics') continue;
      
      let matches = 0;
      for (const kw of context.keywords) {
        if (lowerQuery.includes(kw.toLowerCase())) {
          matches++;
        }
      }
      if (matches > maxMatches) {
        maxMatches = matches;
        bestContext = key;
      }
    }

    return bestContext;
  }

  getParams(contextName) {
    if (this.contexts[contextName]) {
      return { ...this.contexts[contextName].params };
    }
    return { ...this.contexts.general.params };
  }

  autoCalibrate(query) {
    if (this.currentOverride) {
      return {
        context: 'manual_override',
        params: { ...this.currentOverride }
      };
    }
    const contextName = this.detect(query);
    const params = this.getParams(contextName);
    return { context: contextName, params };
  }

  getAll() {
    const descriptors = [];
    for (const key in this.contexts) {
      const { id, name, description, keywords } = this.contexts[key];
      descriptors.push({ id, name, description, keywords });
    }
    return descriptors;
  }

  override(params) {
    this.currentOverride = { ...params };
  }

  clearOverride() {
    this.currentOverride = null;
  }
}

export default CalibrationEngine;
