export const normalizeText = (value) =>
  typeof value === 'string'
    ? value.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLowerCase()
    : '';
export const normalizeTitle = normalizeText;
export const normalizeSkills = (skills) => [
  ...new Set(skills.map(normalizeText).filter(Boolean)),
];
