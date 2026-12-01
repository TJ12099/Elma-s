const COMPACT_SECTIONS = new Set([
  "Add extra fillings",
  "Add to a burger",
  "Add to your meal",
  "Side dishes",
  "Hot drinks",
  "Hot shots",
  "Cold drinks",
  "Iced coffee",
  "Milkshakes",
  "Spirits",
  "Beers & ciders",
  "Wine",
  "Dom Pedros",
  "Kiddies drinks",
  "Kiddies desserts",
]);

const COMPACT_PATTERNS = [
  /^add /i,
  /side dish/i,
  /sauce/i,
  /extra filling/i,
];

export function isCompactMenuSection(section) {
  if (!section) return false;
  if (COMPACT_SECTIONS.has(section)) return true;
  return COMPACT_PATTERNS.some((pattern) => pattern.test(section));
}
