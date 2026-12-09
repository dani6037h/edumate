import type { ReactNode } from 'react';

// Keep plain-text storage and answer keys intact. Only typeset mathematical
// runs at display time; Arabic/Persian prose remains in its normal direction.
const run = /[\p{Script=Latin}\p{Script=Greek}0-9۰-۹٠-٩⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣᵐ√∛∜+−\-×÷*/^=<>≤≥≠≈∈∉⊂⊆⊄⊈∪∩∅∞′%٪°٫٬.,،:;|{}()[\] \t]+/gu;
const atom = /^[\p{Script=Latin}\p{Script=Greek}0-9۰-۹٠-٩⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣᵐ√∛∜٫.]$/u;
const digits = /^[0-9۰-۹٠-٩٫.]+/u;
const superscript = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣᵐ]+/u;
const superMap: Record<string, string> = Object.fromEntries(Array.from('⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣᵐ').map((c, i) => [c, Array.from('۰۱۲۳۴۵۶۷۸۹−+nxm')[i]]));
const toFa = (s: string) => s.replace(/[0-9٠-٩]/g, c => '۰۱۲۳۴۵۶۷۸۹'[Number(c.charCodeAt(0) >= 1632 ? c.charCodeAt(0) - 1632 : c)]).replace(/-(?=[0-9۰-۹a-zA-Z(])/g, '−');

function groupEnd(s: string, i: number): number {
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '(') depth++;
    if (s[j] === ')' && --depth === 0) return j + 1;
  }
  return i;
}
function groupStart(s: string, i: number): number {
  let depth = 0;
  for (let j = i; j >= 0; j--) {
    if (s[j] === ')') depth++;
    if (s[j] === '(' && --depth === 0) return j;
  }
  return i + 1;
}
function stripGroup(s: string) {
  return s[0] === '(' && groupEnd(s, 0) === s.length ? s.slice(1, -1) : s;
}
function leftOperand(s: string, end: number) {
  let i = end;
  while (i > 0) {
    if (s[i - 1] === ')') {
      const start = groupStart(s, i - 1);
      if (start === i) break;
      i = start;
    } else if (atom.test(s[i - 1])) i--;
    else break;
  }
  return i;
}
function rightOperand(s: string, start: number) {
  let i = start;
  if (s[i] === '−' || s[i] === '-') i++;
  while (i < s.length) {
    if (s[i] === '(') {
      const end = groupEnd(s, i);
      if (end === i) break;
      i = end;
    } else if (atom.test(s[i])) i++;
    else if (s[i] === '^') {
      const m = s.slice(i + 1).match(/^[−+\-]?[0-9۰-۹٠-٩]+/u);
      if (m) i += 1 + m[0].length;
      else if (s[i + 1] === '(' && groupEnd(s, i + 1) > i + 1) i = groupEnd(s, i + 1);
      else break;
    } else break;
  }
  // A period after a formula is sentence punctuation, not part of the denominator.
  while (i > start && s[i - 1] === '.') i--;
  return i;
}

export function splitFractions(s: string): {start: number; end: number; numerator: string; denominator: string}[] {
  const result: {start: number; end: number; numerator: string; denominator: string}[] = [];
  if (/\/\/|https?:|\b(?:print|len)\s*\(/i.test(s)) return result;
  for (let slash = s.indexOf('/'); slash !== -1; slash = s.indexOf('/', slash + 1)) {
    let l = slash, r = slash + 1;
    while (l > 0 && /\s/.test(s[l - 1])) l--;
    while (r < s.length && /\s/.test(s[r])) r++;
    const start = leftOperand(s, l), end = rightOperand(s, r);
    const numerator = s.slice(start, l), denominator = s.slice(r, end);
    if (!numerator || !denominator || /^[-−]$/.test(denominator)) continue;
    // Units are not arithmetic exercises; retain conventional SI notation.
    if (/^(?:N|m|km|kg|cm|g|J|W)$/i.test(numerator) && /^(?:kg|s|h|m|cm|m²|m³|s²)$/i.test(denominator)) continue;
    if (result.length && start < result[result.length - 1].end) continue;
    result.push({ start, end, numerator: stripGroup(numerator), denominator: stripGroup(denominator) });
  }
  return result;
}

function renderAtoms(s: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let i = 0, plain = '';
  const flush = () => { if (plain) { nodes.push(toFa(plain)); plain = ''; } };
  while (i < s.length) {
    const sup = s.slice(i).match(superscript);
    if (sup && i > 0) {
      flush(); nodes.push(<sup className="edu-math-power" key={`p${i}`}>{Array.from(sup[0], c => superMap[c]).join('')}</sup>); i += sup[0].length; continue;
    }
    if (s[i] === '^' && i > 0) {
      const end = s[i + 1] === '(' ? groupEnd(s, i + 1) : i + 1 + (s.slice(i + 1).match(/^[−+\-]?(?:[0-9۰-۹٠-٩]+|[a-z])/i)?.[0].length ?? 0);
      if (end > i + 1) { flush(); nodes.push(<sup className="edu-math-power" key={`p${i}`}>{renderExpression(stripGroup(s.slice(i + 1, end)))}</sup>); i = end; continue; }
    }
    if ('√∛∜'.includes(s[i])) {
      const end = s[i + 1] === '(' ? groupEnd(s, i + 1) : i + 1 + (s.slice(i + 1).match(digits)?.[0].length ?? (/[a-z]/i.test(s[i + 1] ?? '') ? 1 : 0));
      if (end > i + 1) {
        flush(); const symbol = s[i];
        nodes.push(<span className="edu-math-root" key={`r${i}`}><span className="edu-math-root-sign">{symbol}</span><span className="edu-math-radicand">{renderExpression(stripGroup(s.slice(i + 1, end)))}</span></span>);
        i = end; continue;
      }
    }
    plain += s[i++];
  }
  flush(); return nodes;
}
function renderExpression(s: string): ReactNode[] {
  const fractions = splitFractions(s);
  const nodes: ReactNode[] = [];
  let start = 0;
  for (const f of fractions) {
    nodes.push(<span key={`t${start}`}>{renderAtoms(s.slice(start, f.start))}</span>);
    nodes.push(<span key={`f${f.start}`} className="edu-math-fraction" role="math" aria-label={`کسر ${toFa(f.numerator)} بر ${toFa(f.denominator)}`}><span className="edu-math-numerator">{renderExpression(f.numerator)}</span><span className="edu-math-denominator">{renderExpression(f.denominator)}</span></span>);
    start = f.end;
  }
  if (start < s.length) nodes.push(<span key={`t${start}`}>{renderAtoms(s.slice(start))}</span>);
  return nodes;
}

export function MathText({ text, formatMath = true }: { text: string; formatMath?: boolean }) {
  if (!formatMath || /\/\/|https?:|\b(?:print|len)\s*\(/i.test(text)) return <span dir="auto" style={{ unicodeBidi: 'isolate' }}>{text}</span>;
  const nodes: ReactNode[] = [];
  let offset = 0;
  for (const m of text.matchAll(run)) {
    const index = m.index ?? 0;
    if (index > offset) nodes.push(text.slice(offset, index));
    const raw = m[0];
    // Preserve surrounding spaces and sentence punctuation in Persian prose.
    const leading = raw.match(/^[\s،;:.]+/)?.[0] ?? '';
    const rest = raw.slice(leading.length);
    const trailing = rest.match(/[\s،;:.]+$/)?.[0] ?? '';
    const body = rest.slice(0, rest.length - trailing.length);
    nodes.push(leading);
    if (body) {
      const mathematical = /[0-9۰-۹٠-٩√∛∜⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣᵐ^=<>≤≥≠≈∈∉⊆⊂∪∩∅∞×÷/]/u.test(body);
      nodes.push(<bdi className={mathematical ? 'edu-math-run' : undefined} dir="ltr" key={`m${index}`}>{mathematical ? renderExpression(body) : body}</bdi>);
    }
    nodes.push(trailing);
    offset = index + raw.length;
  }
  if (offset < text.length) nodes.push(text.slice(offset));
  return <span dir="auto" className="edu-math-text">{nodes}</span>;
}
