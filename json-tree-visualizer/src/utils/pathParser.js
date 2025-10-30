// src/utils/pathParser.js
export function parsePath(pathStr) {
  if (!pathStr) return [];
  // remove leading $.
  let p = pathStr.trim();
  if (p.startsWith('$')) p = p.slice(1);
  if (p.startsWith('.')) p = p.slice(1);

  const tokens = [];
  // split but respect brackets
  let buf = '';
  for (let i = 0; i < p.length; i++) {
    const ch = p[i];
    if (ch === '.') {
      if (buf) { tokens.push(buf); buf = ''; }
    } else if (ch === '[') {
      if (buf) { tokens.push(buf); buf = ''; }
      // capture index until ]
      let j = i + 1;
      let idxBuf = '';
      while (j < p.length && p[j] !== ']') { idxBuf += p[j]; j++; }
      tokens.push(idxBuf); // index as token
      i = j; // skip to ]
    } else {
      buf += ch;
    }
  }
  if (buf) tokens.push(buf);
  return tokens.filter(Boolean);
}
