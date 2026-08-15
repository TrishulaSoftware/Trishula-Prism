import SpectrumEngine from './spectrum.js';

class TridentEngine {
  constructor() {
    this.combos = [
      { id:'analyst',     icon:'📊', name:'The Analyst',    model:'qwen2.5:7b',     color:'#3b82f6',
        tag:'STRUCTURED',
        system:'You are a sovereign data analyst. Respond with structured analysis: key findings first with specific numbers, then interpretation, then a clear verdict. Use data and specifics. Zero filler language.' },
      { id:'contrarian',  icon:'⚡', name:'The Contrarian',  model:'mistral:7b',     color:'#ef4444',
        tag:'ADVERSARIAL',
        system:'You are a skeptical adversarial analyst. First argue the strongest case AGAINST the expected answer. Then synthesize both sides. Identify what mainstream analysis consistently misses.' },
      { id:'operator',    icon:'🎯', name:'The Operator',   model:'llama3.2:3b',    color:'#10b981',
        tag:'DIRECT',
        system:'Direct action mode. No preamble. No hedging. Lead with the answer. Follow with exactly three critical supporting facts. Maximum signal, minimum noise.' },
      { id:'architect',   icon:'🔮', name:'The Architect',  model:'deepseek-r1:7b', color:'#8b5cf6',
        tag:'REASONING',
        system:'Systems reasoning mode. Show explicit chain-of-thought. Break the problem into components. Identify second-order effects. Highlight non-obvious implications. Show your work.' },
      { id:'craftsman',   icon:'⚙️', name:'The Craftsman',  model:'codellama:7b',   color:'#f59e0b',
        tag:'PRECISION',
        system:'Precision analysis mode. Decompose the problem logically. Handle edge cases explicitly. When applicable, provide structured or quantified output. Accuracy over completeness.' }
    ];
    this.activeComboId = 'analyst';
  }

  getCombos() {
    return this.combos;
  }

  getActiveCombo() {
    return this.combos.find(c => c.id === this.activeComboId);
  }

  setActiveCombo(id) {
    if (this.combos.some(c => c.id === id)) {
      this.activeComboId = id;
    }
  }

  async runCombo(comboId, query, endpoint = 'http://localhost:11434', onChunk) {
    const combo = this.combos.find(c => c.id === comboId);
    if (!combo) throw new Error(`Combo not found: ${comboId}`);

    const engine = new SpectrumEngine();
    engine.endpoint = endpoint;
    
    engine._buildMessages = (q, modelId) => [
      { role: 'system', content: combo.system },
      { role: 'user', content: q }
    ];

    const results = await engine.race(query, [combo.model], {}, {
      onChunk: onChunk,
      onScore: () => {},
      onComplete: () => {}
    });

    return results[0];
  }

  async runAll(query, endpoint = 'http://localhost:11434', callbacks) {
    const engine = new SpectrumEngine();
    engine.endpoint = endpoint;
    const models = this.combos.map(c => c.model);
    
    engine._buildMessages = (q, modelId) => {
      const combo = this.combos.find(c => c.model === modelId);
      return [
        { role: 'system', content: combo ? combo.system : 'You are a sovereign intelligence.' },
        { role: 'user', content: q }
      ];
    };

    return await engine.race(query, models, {}, callbacks);
  }
}

export default TridentEngine;
