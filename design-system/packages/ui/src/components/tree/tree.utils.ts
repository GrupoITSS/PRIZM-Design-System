/** Letra sem acento e em minúscula, para comparar a busca com o rótulo. */
function fold(char: string) {
  return char.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/**
 * Divide o rótulo nos trechos que casam com a busca, sem diferenciar maiúscula nem acento
 * ("cafe" acha "Café"). Devolve os pedaços na ordem, com `match` nos que casam.
 */
export function splitHighlight(label: string, query: string | undefined) {
  const q = Array.from(query?.trim() ?? "").map(fold).join("");
  if (!q) return [{ text: label, match: false }];
  const chars = Array.from(label);
  // Texto dobrado e, para cada posição dele, o índice do caractere original.
  let folded = "";
  const origin: number[] = [];
  chars.forEach((c, i) => {
    const f = fold(c);
    folded += f;
    for (let k = 0; k < f.length; k++) origin.push(i);
  });
  const parts: { text: string; match: boolean }[] = [];
  let cursor = 0;
  let from = folded.indexOf(q);
  while (from !== -1) {
    const start = origin[from];
    const end = origin[from + q.length - 1] + 1;
    if (start > cursor) parts.push({ text: chars.slice(cursor, start).join(""), match: false });
    parts.push({ text: chars.slice(start, end).join(""), match: true });
    cursor = end;
    from = folded.indexOf(q, from + q.length);
  }
  if (cursor < chars.length) parts.push({ text: chars.slice(cursor).join(""), match: false });
  return parts;
}
