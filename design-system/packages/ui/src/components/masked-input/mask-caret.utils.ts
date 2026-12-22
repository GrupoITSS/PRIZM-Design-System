import { FieldFormatType } from "./field-format.types";
import { extractDigits, extractPhoneBrDigits, formatFieldValue } from "./field-format.utils";

/** Quantos caracteres de dado (sem a pontuação) cada formato aceita. */
const maxChars: Record<FieldFormatType, number> = {
  [FieldFormatType.CPF]: 11,
  [FieldFormatType.CNPJ]: 14,
  [FieldFormatType.PHONE_BR]: 11,
  [FieldFormatType.CEP]: 8,
  [FieldFormatType.DATE]: 8,
  [FieldFormatType.DIGITS_ONLY]: Infinity,
};

function dataChars(format: FieldFormatType, value: string): string {
  return format === FieldFormatType.CNPJ ? value.replace(/[^0-9A-Za-z]/g, "") : extractDigits(value);
}

/** Posição logo depois do enésimo caractere de dado. */
function positionAfter(format: FieldFormatType, value: string, count: number): number {
  if (count <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < value.length; i++) {
    if (dataChars(format, value.charAt(i))) seen++;
    if (seen === count) return i + 1;
  }
  return value.length;
}

interface MaskEdit {
  format: FieldFormatType;
  /** O que está no campo depois da edição, antes da máscara. */
  raw: string;
  /** Posição do cursor em `raw`; `null` quando o tipo do campo não informa. */
  caret: number | null;
  /** `inputType` e `data` do evento nativo. */
  inputType?: string;
  data?: string | null;
}

/** Aplica a máscara a uma edição e diz onde o cursor fica. */
export function applyMask({ format, raw, caret, inputType, data }: MaskEdit): {
  value: string;
  caret: number | null;
} {
  let source = raw;
  let position = caret;

  // Campo cheio: a tecla a mais é ignorada, em vez de empurrar o último dígito para fora.
  // Só para uma tecla: a sugestão do teclado do celular insere o valor inteiro de uma vez.
  if (
    inputType === "insertText" &&
    data?.length === 1 &&
    position !== null &&
    dataChars(format, raw).length > maxChars[format]
  ) {
    source = raw.slice(0, position - 1) + raw.slice(position);
    position -= 1;
  }

  const value = formatFieldValue(format, source);

  if (position === null) return { value, caret: null };
  if (position >= source.length) return { value, caret: value.length };

  const removedPrefix =
    format === FieldFormatType.PHONE_BR
      ? extractDigits(source).length - extractPhoneBrDigits(source).length
      : 0;
  const count = dataChars(format, source.slice(0, position)).length - removedPrefix;
  let next = positionAfter(format, value, count);

  // Delete em cima da pontuação: ela volta, então o cursor passa por ela para não travar.
  if (inputType === "deleteContentForward") {
    while (next < value.length && !dataChars(format, value.charAt(next))) next++;
  }

  return { value, caret: next };
}
