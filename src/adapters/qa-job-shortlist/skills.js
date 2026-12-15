/** Explicit alias catalog; matches are case-insensitive and bounded by technical-token characters. */
export const SKILLS = Object.freeze({
  java: ['java'],
  javascript: ['javascript'],
  typescript: ['typescript'],
  python: ['python'],
  selenium: ['selenium'],
  playwright: ['playwright'],
  cypress: ['cypress'],
  postman: ['postman'],
  sql: ['sql'],
  postgresql: ['postgresql'],
  docker: ['docker'],
  jenkins: ['jenkins'],
  git: ['git'],
  'github actions': ['github actions'],
  'api testing': ['api testing'],
  'rest api': ['rest api', 'rest apis'],
  'c#': ['c#'],
  'c++': ['c++'],
  '.net': ['.net'],
  'node.js': ['node.js', 'nodejs'],
});
const fold = (value) => value.normalize('NFKC').toLowerCase();
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Match whole terms, including punctuation-bearing technology names. */
export function containsTerm(text, term) {
  const pattern = new RegExp(
    '(?<![\\p{L}\\p{N}_+#.])' +
      escape(fold(term)) +
      '(?![\\p{L}\\p{N}_+#]|\\.(?=\\w))',
    'u',
  );
  return pattern.test(fold(text));
}
/** Conservative local-context rules. Unrecognized language stays ambiguous for review. */
export function extractSkills(title, description, declared = []) {
  const mentions = [];
  const text = [title, description].filter(Boolean).join('. ');
  const clauses = text
    .split(/\.(?=\s|$)|[;\n,!?]+|\b(?:but|pero)\b/iu)
    .map((x) => x.trim())
    .filter(Boolean);
  for (const [skill, aliases] of Object.entries(SKILLS)) {
    for (const clause of clauses) {
      if (!aliases.some((alias) => containsTerm(clause, alias))) continue;
      const value = fold(clause);
      let kind = 'ambiguous';
      const negative =
        /\b(?:not required|not necessary|no experience|not needed|no se requiere|no requiere|sin experiencia)\b|\bno\b.{0,100}\b(?:experience|required|necessary)\b|^not\s/u.test(
          value,
        );
      const conflicting =
        negative &&
        /\b(?:mandatory|must have|obligatorio|obligatoria)\b/u.test(value);
      if (conflicting) kind = 'ambiguous';
      else if (negative) kind = 'not required';
      else if (
        /\b(?:optional|preferred|desirable|a plus|nice to have|opcional|deseable|preferible)\b/u.test(
          value,
        )
      )
        kind = 'preferred';
      else if (
        /\b(?:required|mandatory|must have|requires|requirement|se requiere|obligatorio|obligatoria|requerido|requerida)\b/u.test(
          value,
        )
      )
        kind = 'required';
      mentions.push({ skill, kind, evidence: clause });
    }
  }
  for (const item of declared) {
    const normalized = fold(item.trim());
    const name =
      Object.keys(SKILLS).find((key) =>
        SKILLS[key].some((alias) => fold(alias) === normalized),
      ) ?? normalized;
    mentions.push({
      skill: name,
      kind: 'required',
      evidence: 'declared requirement',
    });
  }
  return mentions;
}
