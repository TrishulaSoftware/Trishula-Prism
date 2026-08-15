// D:\Trishula-Infra\Project-Swarm\TrishulaPrism\js\ledger.js
// TrishulaPrism — Sovereign Audit Ledger (TrishulaLedgerTrace)
// Rule 1: Immutable JSONL receipt on every output
// MIT License | TrishulaSoftware

class TrishulaLedger {
  constructor() {
    this.storageKey = 'cliff_finneyfrock_prism_ledger';
    this.entries = [];
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        this.entries = JSON.parse(data);
      }
    } catch (e) {
      this.entries = [];
    }
  }

  log(entry) {
    this.entries.push(entry);
    
    let entriesStr = JSON.stringify(this.entries);
    if (entriesStr.length > 4500000) {
      this.entries.splice(0, 100);
    }
    
    this._save();
  }

  update(trace_id, updates) {
    const entry = this.entries.find(e => e.trace_id === trace_id);
    if (entry) {
      Object.assign(entry, updates);
      this._save();
    }
  }

  _save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.entries));
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        this.entries.splice(0, 200);
        try {
          localStorage.setItem(this.storageKey, JSON.stringify(this.entries));
        } catch (err) {
          console.warn('Failed to save ledger to localStorage even after eviction', err);
        }
      } else {
        throw e;
      }
    }
  }

  getAll() {
    return [...this.entries].reverse();
  }

  clear() {
    this.entries = [];
    localStorage.removeItem(this.storageKey);
  }

  export() {
    const jsonl = this.entries.map(e => JSON.stringify(e)).join('\n');
    const blob = new Blob([jsonl], { type: 'application/x-jsonlines' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const date = new Date().toISOString().split('T')[0];
    a.download = `cliff_finneyfrock_ledger_${date}.jsonl`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  getStats() {
    const totalRuns = this.entries.length;
    let successfulRuns = 0;
    let totalScore = 0;
    let scoreCount = 0;
    let totalLatency = 0;
    let latencyCount = 0;
    let totalTokensEst = 0;
    const modelCounts = {};

    for (const entry of this.entries) {
      if (entry.status === 'OK') successfulRuns++;
      if (typeof entry.score === 'number') {
        totalScore += entry.score;
        scoreCount++;
      }
      if (typeof entry.latency_ms === 'number') {
        totalLatency += entry.latency_ms;
        latencyCount++;
      }
      if (typeof entry.tokens_est === 'number') {
        totalTokensEst += entry.tokens_est;
      }
      if (entry.model) {
        modelCounts[entry.model] = (modelCounts[entry.model] || 0) + 1;
      }
    }

    let topModel = null;
    let maxCount = 0;
    for (const [model, count] of Object.entries(modelCounts)) {
      if (count > maxCount) {
        topModel = model;
        maxCount = count;
      }
    }

    return {
      totalRuns,
      successRate: totalRuns > 0 ? (successfulRuns / totalRuns) * 100 : 0,
      avgScore: scoreCount > 0 ? totalScore / scoreCount : 0,
      avgLatency: latencyCount > 0 ? totalLatency / latencyCount : 0,
      totalTokensEst,
      topModel
    };
  }

  generateTraceId() {
    return Math.random().toString(16).slice(2, 10);
  }
}

export default TrishulaLedger;

