const REPLACEMENTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bT3 Code CLI\b/g, "Pensum CLI"],
  [/\bT3 Code\b/g, "Pensum"],
  [/\bT3 Connect\b/g, "Pensum Connect"],
  [/\bt3\.codes\b/g, "pensum.app"],
];

const KEEP_UPSTREAM = /\b(unofficial fork|T3 Tools Inc\.|not affiliated with T3 Tools)\b/i;

export function rebrandCopy(text: string): string {
  if (KEEP_UPSTREAM.test(text)) return text;
  return REPLACEMENTS.reduce(
    (value, [pattern, replacement]) => value.replace(pattern, replacement),
    text,
  );
}
