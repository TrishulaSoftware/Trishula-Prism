// D:\Trishula-Infra\Project-Swarm\TrishulaPrism\js\doctrine.js  
// TrishulaPrism — Trishula Sovereign Doctrine Engine
// PULSE V2.39 | L0 Constitution | Rule 0/1/2/3
// MIT License | TrishulaSoftware

class TrishulaDoctrine {
  static DOCTRINE = {
    version: 'PULSE V2.39',
    constitution: 'L0 Active',
    rules: [
      'Rule 0: Shadow snapshot before every operation',
      'Rule 1: Immutable JSONL ledger receipt on every output',
      'Rule 2: Scope fence — all operations within D:/Trishula-Infra/',
      'Rule 3: Dry-run gate — kinetic actions preview before execution'
    ],
    scope: 'D:/Trishula-Infra/',
    blacklist: ['LangChain','LiteLLM','CrewAI','AutoGen','cloud API without approval'],
    mandate: 'Local Ollama first. Zero cloud data egress by default.',
    watermarkText: '\u200B\u200C\u200B'
  };

  getHeader() {
    return `─────────────────────────────────────────────────────\nTRISHULA PRISM SOVEREIGN OUTPUT | RULE 0/1/2/3 COMPLIANT\nDoctrine: PULSE V2.39 | L0 Constitution Active\nScope: D:/Trishula-Infra/ | Local Ollama | Zero Telemetry\n─────────────────────────────────────────────────────`;
  }

  check(text) {
    const lowerText = text.toLowerCase();
    const violations = [];
    for (const term of TrishulaDoctrine.DOCTRINE.blacklist) {
      if (lowerText.includes(term.toLowerCase())) {
        violations.push(term);
      }
    }
    return {
      compliant: violations.length === 0,
      violations
    };
  }

  enforce(query) {
    const result = this.check(query);
    if (!result.compliant) {
      throw new Error('Doctrine violation: ' + result.violations.join(', '));
    }
  }

  getVersion() {
    return `${TrishulaDoctrine.DOCTRINE.version} | ${TrishulaDoctrine.DOCTRINE.constitution}`;
  }

  getRules() {
    return TrishulaDoctrine.DOCTRINE.rules;
  }

  watermark(text) {
    return text + TrishulaDoctrine.DOCTRINE.watermarkText;
  }

  get BLACKLIST() {
    return TrishulaDoctrine.DOCTRINE.blacklist;
  }
}

export default TrishulaDoctrine;

