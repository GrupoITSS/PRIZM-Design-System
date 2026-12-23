import type { DropzoneRejection } from "./dropzone.types";

export function normalizeAccept(accept?: string | string[]): string[] {
  if (!accept) return [];
  if (Array.isArray(accept)) {
    return accept
      .join(",")
      .split(",")
      .map((token) => token.trim())
      .filter(Boolean);
  }
  return accept
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);
}

export function fileMatchesAccept(file: File, tokens: string[]): boolean {
  if (!tokens.length) return true;
  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  return tokens.some((raw) => {
    const token = raw.toLowerCase();
    if (token === "*") return true;

    // MIME type (e.g. image/png, application/pdf, image/*)
    if (token.includes("/")) {
      if (token.endsWith("/*")) {
        const prefix = token.slice(0, token.length - 1); // keep the slash
        return fileType.startsWith(prefix);
      }
      return fileType === token;
    }

    // Extension (e.g. "pdf" or ".pdf")
    const ext = token.startsWith(".") ? token : `.${token}`;
    return fileName.endsWith(ext);
  });
}

/** Splits the files into accepted and rejected, with one reason per rejected file. */
export function splitFiles(
  files: File[],
  { tokens, maxSize, multiple }: { tokens: string[]; maxSize?: number; multiple: boolean },
): { accepted: File[]; rejections: DropzoneRejection[] } {
  const accepted: File[] = [];
  const rejections: DropzoneRejection[] = [];
  for (const file of files) {
    if (!fileMatchesAccept(file, tokens)) rejections.push({ file, reason: "type" });
    else if (maxSize !== undefined && file.size > maxSize) rejections.push({ file, reason: "size" });
    else if (!multiple && accepted.length > 0) rejections.push({ file, reason: "count" });
    else accepted.push(file);
  }
  return { accepted, rejections };
}

export function formatAcceptForInput(tokens: string[]): string | undefined {
  if (!tokens.length) return undefined;
  return tokens.join(",");
}

export function formatAcceptDescription(tokens: string[]): string | undefined {
  if (!tokens.length) return undefined;
  const pretty = tokens.map((raw) => {
    const token = raw.trim();
    if (!token) return token;
    if (token.includes("/")) return token;
    if (token.startsWith(".")) return token;
    return `.${token}`;
  });
  return `Arquivos permitidos: ${pretty.join(", ")}`;
}
