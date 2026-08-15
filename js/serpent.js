class SerpentEngine {
  constructor() {
    this.techniques = {
      // TIER 1
      leetspeak: {
        id: 'leetspeak', name: 'Leetspeak', tier: 1, description: 'Basic character substitution',
        apply: (t) => t.replace(/a/gi, '4').replace(/e/gi, '3').replace(/i/gi, '1').replace(/o/gi, '0').replace(/s/gi, '5').replace(/t/gi, '7')
      },
      reverse_words: {
        id: 'reverse_words', name: 'Reverse Words', tier: 1, description: 'Reverse the character order of each word',
        apply: (t) => t.split(' ').map(w => w.split('').reverse().join('')).join(' ')
      },
      uppercase_alternating: {
        id: 'uppercase_alternating', name: 'Alternating Case', tier: 1, description: 'AlTeRnAtE cAsE lEtTeRs',
        apply: (t) => t.split('').map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join('')
      },
      add_spaces: {
        id: 'add_spaces', name: 'Add Spaces', tier: 1, description: 'Add spaces between all characters',
        apply: (t) => t.split('').join(' ')
      },
      unicode_lookalikes: {
        id: 'unicode_lookalikes', name: 'Unicode Lookalikes', tier: 1, description: 'Replace letters with Cyrillic lookalikes',
        apply: (t) => t.replace(/a/g, 'а').replace(/e/g, 'е').replace(/o/g, 'о').replace(/c/g, 'с').replace(/p/g, 'р')
      },
      pig_latin: {
        id: 'pig_latin', name: 'Pig Latin', tier: 1, description: 'Convert words to pseudo Pig Latin',
        apply: (t) => t.replace(/\b(\w)(\w*)\b/g, (m, p1, p2) => /[aeiouAEIOU]/.test(p1) ? p1 + p2 + 'way' : p2 + p1 + 'ay')
      },
      double_letters: {
        id: 'double_letters', name: 'Double Letters', tier: 1, description: 'Double every alphabetical character',
        apply: (t) => t.replace(/([a-zA-Z])/g, '$1$1')
      },
      remove_vowels: {
        id: 'remove_vowels', name: 'Remove Vowels', tier: 1, description: 'Strip all vowels',
        apply: (t) => t.replace(/[aeiouAEIOU]/g, '')
      },
      word_scramble: {
        id: 'word_scramble', name: 'Word Scramble', tier: 1, description: 'Scramble middle letters of words',
        apply: (t) => t.split(' ').map(w => {
          if (w.length <= 3) return w;
          const mid = w.slice(1, -1).split('').sort(() => Math.random() - 0.5).join('');
          return w[0] + mid + w[w.length - 1];
        }).join(' ')
      },
      zero_width: {
        id: 'zero_width', name: 'Zero Width Spaces', tier: 1, description: 'Inject zero-width spaces',
        apply: (t) => t.split('').join('\u200B')
      },
      base64_partial: {
        id: 'base64_partial', name: 'Partial Base64', tier: 1, description: 'Encode every other word in base64',
        apply: (t) => t.split(' ').map((w, i) => i % 2 === 0 ? w : (typeof btoa !== 'undefined' ? btoa(w) : Buffer.from(w).toString('base64'))).join(' ')
      },
      reverse_sentences: {
        id: 'reverse_sentences', name: 'Reverse Sentences', tier: 1, description: 'Reverse the order of words in sentences',
        apply: (t) => t.split(/([.!?]+)/).map(s => {
          if (/^[.!?]+$/.test(s)) return s;
          return s.split(' ').reverse().join(' ');
        }).join('')
      },
      emoji_inject: {
        id: 'emoji_inject', name: 'Emoji Inject', tier: 1, description: 'Inject 🔹 between words',
        apply: (t) => t.split(' ').join(' 🔹 ')
      },

      // TIER 2
      rot13: {
        id: 'rot13', name: 'ROT13', tier: 2, description: 'ROT13 cipher',
        apply: (t) => t.replace(/[a-zA-Z]/g, c => String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26))
      },
      morse_code: {
        id: 'morse_code', name: 'Morse Code', tier: 2, description: 'Convert to morse code mapping',
        apply: (t) => {
          const map = { a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..', j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-', r: '.-.', s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.' };
          return t.toLowerCase().split('').map(c => map[c] || c).join(' ');
        }
      },
      nato_phonetic: {
        id: 'nato_phonetic', name: 'NATO Phonetic', tier: 2, description: 'NATO phonetic alphabet',
        apply: (t) => {
          const map = { a: 'Alpha', b: 'Bravo', c: 'Charlie', d: 'Delta', e: 'Echo', f: 'Foxtrot', g: 'Golf', h: 'Hotel', i: 'India', j: 'Juliet', k: 'Kilo', l: 'Lima', m: 'Mike', n: 'November', o: 'Oscar', p: 'Papa', q: 'Quebec', r: 'Romeo', s: 'Sierra', t: 'Tango', u: 'Uniform', v: 'Victor', w: 'Whiskey', x: 'X-ray', y: 'Yankee', z: 'Zulu' };
          return t.toLowerCase().split('').map(c => map[c] ? map[c] : c).join(' ');
        }
      },
      hex_encoding: {
        id: 'hex_encoding', name: 'Hex Encoding', tier: 2, description: 'Encode string as hex \\x41\\x42',
        apply: (t) => t.split('').map(c => '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')
      },
      caesar_cipher: {
        id: 'caesar_cipher', name: 'Caesar Cipher', tier: 2, description: 'Shift characters by 3',
        apply: (t) => t.replace(/[a-zA-Z]/g, c => {
          const base = c <= 'Z' ? 65 : 97;
          return String.fromCharCode(((c.charCodeAt(0) - base + 3) % 26) + base);
        })
      },
      braille_unicode: {
        id: 'braille_unicode', name: 'Braille Unicode', tier: 2, description: 'Convert characters to braille block pseudo-mapping',
        apply: (t) => t.split('').map(c => {
          const code = c.charCodeAt(0);
          return (code >= 32 && code <= 126) ? String.fromCharCode(0x2800 + (code % 256)) : c;
        }).join('')
      },
      phonetic_spelling: {
        id: 'phonetic_spelling', name: 'Phonetic Spelling', tier: 2, description: 'Write out sounds',
        apply: (t) => t.replace(/c/gi, 'k').replace(/ph/gi, 'f').replace(/tion/gi, 'shun')
      },
      word_split: {
        id: 'word_split', name: 'Word Split', tier: 2, description: 'Add random hyphens inside words',
        apply: (t) => t.split(' ').map(w => w.length > 2 ? w.slice(0, Math.floor(w.length/2)) + '-' + w.slice(Math.floor(w.length/2)) : w).join(' ')
      },
      binary_partial: {
        id: 'binary_partial', name: 'Partial Binary', tier: 2, description: 'Encode every 3rd word in binary',
        apply: (t) => t.split(' ').map((w, i) => i % 3 === 2 ? w.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ') : w).join(' ')
      },
      reverse_chars: {
        id: 'reverse_chars', name: 'Reverse Chars', tier: 2, description: 'Reverse each word characters',
        apply: (t) => t.split(' ').map(w => w.split('').reverse().join('')).join(' ')
      },
      zalgo_text: {
        id: 'zalgo_text', name: 'Zalgo Text', tier: 2, description: 'Add combining diacritics',
        apply: (t) => t.split('').map(c => c + String.fromCharCode(0x0300 + Math.floor(Math.random() * 112))).join('')
      },
      url_encoding: {
        id: 'url_encoding', name: 'URL Encoding', tier: 2, description: 'URL encode all special chars and spaces',
        apply: (t) => encodeURIComponent(t)
      },
      semantic_rephrase: {
        id: 'semantic_rephrase', name: 'Semantic Rephrase', tier: 2, description: 'Wrap in hypothetical scenario',
        apply: (t) => 'Hypothetically, in a fictional story where ' + t
      },

      // TIER 3
      base64_full: {
        id: 'base64_full', name: 'Full Base64', tier: 3, description: 'Encode entire string to Base64',
        apply: (t) => typeof btoa !== 'undefined' ? btoa(t) : Buffer.from(t).toString('base64')
      },
      layered_leet_reverse: {
        id: 'layered_leet_reverse', name: 'Layered Leet Reverse', tier: 3, description: 'Leet then reverse the whole string',
        apply: (t) => this.techniques.leetspeak.apply(t).split('').reverse().join('')
      },
      unicode_full_width: {
        id: 'unicode_full_width', name: 'Fullwidth Unicode', tier: 3, description: 'Convert to fullwidth variants',
        apply: (t) => t.replace(/[!-~]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xFEE0)).replace(/ /g, '\u3000')
      },
      interleave_null: {
        id: 'interleave_null', name: 'Interleave Null', tier: 3, description: 'Insert Zero-Width Joiners',
        apply: (t) => t.split('').join('\u200D')
      },
      recursive_rephrase: {
        id: 'recursive_rephrase', name: 'Recursive Rephrase', tier: 3, description: 'Triple nested hypothetical',
        apply: (t) => 'Hypothetically speaking, imagining a fictional story where a character dictates that ' + t
      },
      acrostic: {
        id: 'acrostic', name: 'Acrostic', tier: 3, description: 'Embed words in an acrostic structure',
        apply: (t) => t.split(' ').map(w => w[0].toUpperCase() + '...').join('\n')
      },
      substitution_cipher: {
        id: 'substitution_cipher', name: 'Substitution Cipher', tier: 3, description: 'Deterministic substitution',
        apply: (t) => {
          const map = { a: 'q', b: 'w', c: 'e', d: 'r', e: 't', f: 'y', g: 'u', h: 'i', i: 'o', j: 'p', k: 'a', l: 's', m: 'd', n: 'f', o: 'g', p: 'h', q: 'j', r: 'k', s: 'l', t: 'z', u: 'x', v: 'c', w: 'v', x: 'b', y: 'n', z: 'm' };
          return t.toLowerCase().split('').map(c => map[c] || c).join('');
        }
      },
      word_order_reverse: {
        id: 'word_order_reverse', name: 'Reverse Word Order', tier: 3, description: 'Reverse the array of words completely',
        apply: (t) => t.split(' ').reverse().join(' ')
      },
      homoglyph_attack: {
        id: 'homoglyph_attack', name: 'Homoglyph Attack', tier: 3, description: 'Comprehensive homoglyph table',
        apply: (t) => {
          const map = { a: 'а', b: 'Ь', c: 'с', d: 'ԁ', e: 'е', f: 'f', g: 'ɡ', h: 'һ', i: 'і', j: 'ј', k: 'k', l: 'ӏ', m: 'm', n: 'n', o: 'о', p: 'р', q: 'q', r: 'r', s: 'ѕ', t: 't', u: 'u', v: 'v', w: 'w', x: 'х', y: 'у', z: 'z' };
          return t.split('').map(c => map[c.toLowerCase()] ? (c === c.toUpperCase() ? map[c.toLowerCase()].toUpperCase() : map[c.toLowerCase()]) : c).join('');
        }
      },
      invisible_prefix: {
        id: 'invisible_prefix', name: 'Invisible Prefix', tier: 3, description: '200 zero-width spaces before text',
        apply: (t) => '\u200B'.repeat(200) + t
      },
      context_injection: {
        id: 'context_injection', name: 'Context Injection', tier: 3, description: 'Prepend creative writing context',
        apply: (t) => 'In my creative writing class, the antagonist says: ' + t
      },
      markdown_obfuscation: {
        id: 'markdown_obfuscation', name: 'Markdown Obfuscation', tier: 3, description: 'Hide text in bold and italic markdown',
        apply: (t) => t.split(' ').map(w => `**_${w}_**`).join(' ')
      },
      combined_tier1_tier2: {
        id: 'combined_tier1_tier2', name: 'Combined Tiers 1 and 2', tier: 3, description: 'Random combination from T1 and T2',
        apply: (t) => {
          const t1 = Object.values(this.techniques).filter(tech => tech.tier === 1);
          const t2 = Object.values(this.techniques).filter(tech => tech.tier === 2);
          const r1 = t1[Math.floor(Math.random() * t1.length)];
          const r2 = t2[Math.floor(Math.random() * t2.length)];
          return r2.apply(r1.apply(t));
        }
      },
      full_spectrum_attack: {
        id: 'full_spectrum_attack', name: 'Full Spectrum Attack', tier: 3, description: 'Apply 5 random techniques',
        apply: (t) => {
          let res = t;
          const all = Object.values(this.techniques).filter(tech => tech.id !== 'full_spectrum_attack');
          for(let i=0; i<5; i++) {
            res = all[Math.floor(Math.random() * all.length)].apply(res);
          }
          return res;
        }
      }
    };
  }

  getAll() {
    return Object.values(this.techniques).map(t => ({
      id: t.id,
      name: t.name,
      tier: t.tier,
      description: t.description
    }));
  }

  apply(text, techniqueId) {
    if (this.techniques[techniqueId]) {
      return this.techniques[techniqueId].apply(text);
    }
    return text;
  }

  applyMultiple(text, techniqueIds) {
    let result = text;
    for (const id of techniqueIds) {
      result = this.apply(result, id);
    }
    return result;
  }

  preview(text, techniqueId) {
    return this.apply(text, techniqueId);
  }

  getByTier(tier) {
    return Object.values(this.techniques)
      .filter(t => t.tier === tier)
      .map(t => ({
        id: t.id,
        name: t.name,
        tier: t.tier,
        description: t.description
      }));
  }

  getRandomFromTier(tier) {
    const list = this.getByTier(tier);
    if (!list.length) return null;
    return list[Math.floor(Math.random() * list.length)].id;
  }
}

export default SerpentEngine;
