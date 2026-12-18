// Church Slavonic legacy-encoding converters: HIP -> Unicode, UCS <-> Unicode.
// A port of Lingua::CU::Scripts::HIP and Lingua::CU::Scripts::UCS (Aleksandr Andreev),
// which powered the old hip2utf.cgi and ucs2utf.cgi scripts on ponomar.net.
import { HIP, UCS } from './tables.js';

const escape = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');

// One regex alternation per table, in table order. Like Perl, JS alternation is
// first-match, so the order of the source tables is preserved deliberately.
function compile(pairs) {
  const map = new Map(pairs);
  const re = new RegExp(pairs.map(([k]) => escape(k)).join('|'), 'gu');
  return s => s.replace(re, m => map.get(m));
}

// ---- HIP -> Unicode ------------------------------------------------------
const DIACRITICS = '\\u0300-\\u036F\\u0483-\\u0487\\u2DE0-\\u2DFF';
const NUMSIGNS = {
  'тьма': '\u20DD', 'легион': '\u0488', 'леодр': '\u0489',
  'вран': '\uA670', 'колода': '\uA671',
};
const hipMap = compile(HIP);
const numsignRe = new RegExp(`<(${Object.keys(NUMSIGNS).join('|')})>&\\{([\\p{L}\\p{N}_]+)\\}`, 'gu');
const dotRe = new RegExp(`\u0456([^${DIACRITICS}])`, 'gu');

export function hip2unicode(text) {
  // Large-number signs enclose a numeral: <тьма>&{а} gives а followed by the sign.
  // (Lingua::CU meant to do this but its loop never touched the string.)
  let s = text.replace(numsignRe, (_, name, num) => num + NUMSIGNS[name]);
  s = hipMap(s);
  // HIP writes "i" for both і and ї; і before a letter (not a mark) takes the dots,
  // and the private-use placeholder from "_i" is the explicitly undotted і.
  s = s.replace(dotRe, '\u0456\u0308$1').replace(/\uF8FF/g, '\u0456');
  return s.normalize('NFC');
}

// ---- UCS -> Unicode ------------------------------------------------------
const ucsMap = compile(UCS);

export function ucs2unicode(text) {
  // UCS has no capital wide Є; a capital Е with a breathing is word-initial Є.
  return ucsMap(text).replace(/\u0415\u0486/g, '\u0404\u0486').normalize('NFC');
}

// ---- Unicode -> UCS ------------------------------------------------------
// Several UCS characters can produce the same Unicode (titlo is &, 7 and \);
// the first one in the table is used. Matching is longest-first, on NFD text,
// so precomposed letters such as ѐ or ї still find their decomposed entries.
const rev = new Map();
for (const [k, v] of UCS) {
  const key = v.normalize('NFD');
  if (!rev.has(key)) rev.set(key, k);
}
const revKeys = [...rev.keys()].sort((a, b) => b.length - a.length);
const revRe = new RegExp(revKeys.map(escape).join('|'), 'gu');

export function unicode2ucs(text) {
  const s = text.replace(/\u0404(?=\u0486)/g, '\u0415').normalize('NFD');
  let out = '', last = 0;
  for (const m of s.matchAll(revRe)) {
    // Text between matches is plain Cyrillic; recompose it (й, ё) for the 8-bit font.
    out += s.slice(last, m.index).normalize('NFC') + rev.get(m[0]);
    last = m.index + m[0].length;
  }
  return out + s.slice(last).normalize('NFC');
}
