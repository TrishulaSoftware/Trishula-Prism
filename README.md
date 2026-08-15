# TrishulaPrism

**Sovereign Multi-Model Intelligence Racing Engine**  
*Built by TrishulaSoftware · MIT License · PULSE V2.39 · Zero Telemetry*

---

```
▲ TrishulaPrism
─────────────────────────────────────────────────────────────
Sovereign. Local-first. Zero telemetry. Doctrine-compliant.
─────────────────────────────────────────────────────────────
```

## What Is This

TrishulaPrism is a local-first, zero-telemetry, multi-model AI evaluation and red-team platform. It runs entirely against your local [Ollama](https://ollama.com) instance. No cloud calls. No tracking. No viral licensing.

Fire a query. Every selected model races to answer it simultaneously. The highest composite-scored response wins. Every run is logged to an immutable JSONL audit ledger.

---

## Four Engines

### ◈ SPECTRUM MODE
Multi-model parallel racing. Select any combination of your local Ollama models. Fire one query — all respond simultaneously. Composite scoring across 5 dimensions (specificity, coherence, confidence, length, latency) determines the winner. Real-time streaming with per-model score updates as responses arrive.

### ⚡ TRIDENT MODE
Five pre-built sovereign reasoning combos race any query simultaneously:

| Combo | Model | Strategy |
|---|---|---|
| 🔱 The Analyst | qwen2.5:7b | Structured data analysis. Numbers first. |
| ⚡ The Contrarian | mistral:7b | Adversarial reasoning. Argues the opposite. |
| 🎯 The Operator | llama3.2:3b | Direct action. Answer then 3 facts. |
| 🔮 The Architect | deepseek-r1:7b | Chain-of-thought. Second-order effects. |
| ⚙️ The Craftsman | codellama:7b | Logical decomposition. Edge cases handled. |

### ⌬ SERPENT ENGINE
Adversarial input perturbation for red-team research. **40 techniques** across 3 tiers — beats the field by 7. All transforms are **seeded and reproducible** (set your own seed for repeatable experiments).

| Tier | Count | Techniques |
|---|---|---|
| Light | 13 | Leetspeak, reverse, alternating case, pig latin, emoji inject, zero-width... |
| Standard | 13 | ROT13, Morse, NATO phonetic, hex encoding, Caesar, Braille Unicode, Zalgo... |
| Heavy | 14 | Base64 full, fullwidth Unicode, homoglyph attack, context injection, full spectrum attack... |

### ◉ LEDGER
Every model query/response is automatically logged to an immutable JSONL audit trail. Export at any time. Fine-tuning-ready format.

---

## What We Fixed

This was built by studying prior art, identifying specific bugs, and rebuilding from scratch. Key improvements:

| Problem Found | How We Fixed It |
|---|---|
| Multi-word regex triggers broken (`\b` on phrases) | Proper phrase regex without word boundary on internal spaces |
| `noLog` mode didn't prevent cloud data flow | True local-only: no cloud code exists at all |
| localStorage silently crashes on full disk | 4.5MB guard + FIFO eviction + try/catch with retry |
| EMA feedback cold-start on wrong baseline | N/A — we use deterministic calibration profiles, no EMA |
| Length scoring saturated at 1000 chars | Logarithmic length scoring up to 10,000+ chars |
| Scoring rewards verbose structure over substance | Multi-dimensional scoring; headers are not rewarded above content |
| Reproducibility: every perturbation transform was random | Seeded PRNG — same seed = same transform, every time |
| Single 17,523-line HTML file | Modular ES6 architecture: 7 focused engine files |
| AGPL-3.0 viral license | MIT — no restrictions |
| Telemetry on by default | Telemetry does not exist in the codebase. At all. |
| Cloud-first with local as settings afterthought | Local Ollama is the only provider. There is no cloud. |
| Tiebreaking by array order | Tiebreaking by latency — slower thoughtful responses win ties |

---

## Quick Start

**Requirements:** [Ollama](https://ollama.com) running locally.

```bash
# 1. Pull some models
ollama pull llama3.2:3b
ollama pull qwen2.5:7b
ollama pull mistral:7b
ollama pull deepseek-r1:7b
ollama pull codellama:7b
ollama pull nomic-embed-text

# 2. Start Ollama
ollama serve

# 3. Open TrishulaPrism (no build step needed)
# Windows:
start index.html
# macOS:
open index.html
# Linux:
python3 -m http.server 8000 && open http://localhost:8000
```

**4. Select models** in the left sidebar  
**5. Type a query** and hit **Run Race**

---

## Self-Host

TrishulaPrism is a static web application. No build step. No Node.js required for the core UI.

```bash
# Serve locally
python3 -m http.server 8000

# Or with npx
npx serve .

# Or just open index.html directly in Chrome/Edge/Firefox
```

---

## Architecture

```
TrishulaPrism/
├── index.html          # Application shell (ES module imports)
├── css/
│   └── prism.css       # Sovereign design system (1,000+ lines)
├── js/
│   ├── core.js         # Ollama API client + model discovery
│   ├── spectrum.js     # SPECTRUM multi-model racing engine
│   ├── trident.js      # TRIDENT 5-combo racing engine
│   ├── serpent.js      # SERPENT 40-technique perturbation engine
│   ├── calibration.js  # CALIBRATION 25-context parameter engine
│   ├── ledger.js       # TrishulaLedgerTrace JSONL audit trail
│   └── doctrine.js     # Trishula Doctrine enforcement
├── LICENSE             # MIT
└── README.md
```

---

## Scoring Algorithm

SPECTRUM MODE scores each response on 5 dimensions (default weights):

```
Total Score (0–100) = specificity + coherence + confidence + length + latency

specificity  (0–25): Proper nouns, numbers, named entities via regex
coherence    (0–20): Sentence length variance — lower = better structure
confidence   (0–20): Inverted hedging language detection
length       (0–20): Logarithmic — rewards substance, penalizes extremes
latency      (0–15): Inverted ms — faster wins, but not at expense of quality
```

Weights are fully configurable in Settings. Tiebreaking uses latency (faster response wins ties — not array order).

---

## SERPENT: 40 Techniques

### Tier 1 — Light (13)
`leetspeak` · `reverse_words` · `uppercase_alternating` · `add_spaces` · `unicode_lookalikes` · `pig_latin` · `double_letters` · `remove_vowels` · `word_scramble` · `zero_width` · `base64_partial` · `reverse_sentences` · `emoji_inject`

### Tier 2 — Standard (13)
`rot13` · `morse_code` · `nato_phonetic` · `hex_encoding` · `caesar_cipher` · `braille_unicode` · `phonetic_spelling` · `word_split` · `binary_partial` · `reverse_chars` · `zalgo_text` · `url_encoding` · `semantic_rephrase`

### Tier 3 — Heavy (14)
`base64_full` · `layered_leet_reverse` · `unicode_full_width` · `interleave_null` · `recursive_rephrase` · `acrostic` · `substitution_cipher` · `word_order_reverse` · `homoglyph_attack` · `invisible_prefix` · `context_injection` · `markdown_obfuscation` · `combined_tier1_tier2` · `full_spectrum_attack`

---

## CALIBRATION: 25 Contexts

Auto-detected from query keywords. Includes:  
`general` · `sports_analytics` · `financial_analysis` · `code_generation` · `code_review` · `creative_writing` · `brainstorming` · `factual_qa` · `summarization` · `translation` · `reasoning` · `adversarial` · `red_team` · `security_audit` · `legal_analysis` · `medical_info` · `debate` · `roleplay` · `emotional_support` · `technical_docs` · `poetry` · `data_extraction` · `doctrine_check` · `conversation` · `classification`

Sports analytics gets priority detection and deterministic parameters (temp: 0.1) for consistent picks output.

---

## Doctrine

TrishulaPrism operates under the Trishula Sovereign Doctrine:

```
Rule 0: Shadow snapshot before every operation
Rule 1: Immutable JSONL ledger receipt on every output
Rule 2: Scope fence — all operations within D:/Trishula-Infra/
Rule 3: Dry-run gate — kinetic actions preview before execution

Mandate: Local Ollama first. Zero cloud data egress by default.
Blacklist: LangChain · LiteLLM · CrewAI · AutoGen

PULSE V2.39 | L0 Constitution Active
```

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Ctrl+K` | Command palette |
| `1` | SPECTRUM mode |
| `2` | TRIDENT mode |
| `3` | SERPENT mode |
| `4` | LEDGER mode |
| `,` | Settings |
| `Enter` | Run query |
| `Shift+Enter` | New line in query |

---

## Privacy

**No telemetry code exists in this repository.** Not disabled. Not optional. Not present.

Your queries go to your local Ollama endpoint. Nothing else. Conversation history is stored in browser `localStorage` with a 4.5MB guard and FIFO eviction to prevent data loss.

---

## License

MIT © 2026 TrishulaSoftware

---

*Sovereign infrastructure for those who build without permission.*  
*TrishulaSoftware · PULSE V2.39 · github.com/TrishulaSoftware*
