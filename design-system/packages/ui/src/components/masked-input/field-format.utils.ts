import { FieldFormatType, type MaskName } from "./field-format.types";

const DIGITS_ONLY_REGEX = /\D/g;

export function extractDigits(value: string | null | undefined): string {
  if (!value) return "";
  return value.replace(DIGITS_ONLY_REGEX, "");
}

/**
 * CNPJ alfanumérico (RFB): 12 primeiros caracteres A-Z/0-9; DV finais só dígitos.
 */
export function extractCnpjChars(value: string | null | undefined): string {
  if (!value) return "";
  const cleaned = value.toUpperCase().replace(/[^0-9A-Z]/g, "");
  const body = cleaned.slice(0, 12);
  const checkDigits = cleaned.slice(12).replace(/\D/g, "").slice(0, 2);
  return `${body}${checkDigits}`.slice(0, 14);
}

export function formatCpf(value: string): string {
  const numbers = extractDigits(value).slice(0, 11);

  return numbers
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

export function formatCnpj(value: string): string {
  const chars = extractCnpjChars(value);

  if (chars.length === 14) {
    return chars.replace(
      /([0-9A-Z]{2})([0-9A-Z]{3})([0-9A-Z]{3})([0-9A-Z]{4})([0-9]{2})/,
      "$1.$2.$3/$4-$5",
    );
  }

  return chars
    .replace(/([0-9A-Z]{2})([0-9A-Z])/, "$1.$2")
    .replace(/([0-9A-Z]{3})([0-9A-Z])/, "$1.$2")
    .replace(/([0-9A-Z]{3})([0-9A-Z])/, "$1/$2")
    .replace(/([0-9A-Z]{4})([0-9]{1,2})$/, "$1-$2");
}

/**
 * Dígitos do telefone com DDD, sem o código do país (+55) nem o zero antes do DDD.
 * O 55 só sai quando o número veio de fora do campo (colado, preenchido ou da API): com
 * `+` na frente ou com 12 ou 13 dígitos sem parênteses. Depois de formatado, `(55)` é o DDD
 * de Santa Maria (RS) e fica.
 */
export function extractPhoneBrDigits(value: string | null | undefined): string {
  if (!value) return "";
  const digits = extractDigits(value).replace(/^0+/, "");
  const hasCountryCode =
    digits.startsWith("55") &&
    (/^\s*\+/.test(value) || (digits.length >= 12 && digits.length <= 13 && !value.includes("(")));
  return hasCountryCode ? digits.slice(2).replace(/^0+/, "") : digits;
}

export function formatPhoneBr(value: string): string {
  const numbers = extractPhoneBrDigits(value).slice(0, 11);

  if (numbers.length <= 2) {
    return numbers.length ? `(${numbers}` : "";
  }

  if (numbers.length <= 6) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  }

  if (numbers.length <= 10) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
  }

  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
}

export function formatCep(value: string): string {
  const numbers = extractDigits(value).slice(0, 8);

  if (numbers.length <= 5) return numbers;

  return `${numbers.slice(0, 5)}-${numbers.slice(5)}`;
}

/** Data em dd/mm/aaaa. Aceita também o formato da API (aaaa-mm-dd, com ou sem hora). */
export function formatDate(value: string): string {
  const iso = /^\s*(\d{4})-(\d{2})-(\d{2})(?!\d)/.exec(value);
  const numbers = iso ? `${iso[3]}${iso[2]}${iso[1]}` : extractDigits(value).slice(0, 8);

  if (numbers.length <= 2) return numbers;
  if (numbers.length <= 4) return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;

  return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4)}`;
}

const formatByMaskName: Record<MaskName, FieldFormatType> = {
  cpf: FieldFormatType.CPF,
  cnpj: FieldFormatType.CNPJ,
  phone: FieldFormatType.PHONE_BR,
  cep: FieldFormatType.CEP,
  date: FieldFormatType.DATE,
  digits: FieldFormatType.DIGITS_ONLY,
};

/** Aceita o nome da máscara (`"cpf"`) ou o valor dos enums antigos (`"CPF"`). */
export function resolveFieldFormat(mask: string): FieldFormatType {
  return mask in formatByMaskName ? formatByMaskName[mask as MaskName] : (mask as FieldFormatType);
}

const formatters: Record<FieldFormatType, (value: string) => string> = {
  [FieldFormatType.CPF]: formatCpf,
  [FieldFormatType.CNPJ]: formatCnpj,
  [FieldFormatType.PHONE_BR]: formatPhoneBr,
  [FieldFormatType.CEP]: formatCep,
  [FieldFormatType.DATE]: formatDate,
  [FieldFormatType.DIGITS_ONLY]: extractDigits,
};

export function resolveDocumentFormat(documentType: string | undefined): FieldFormatType | null {
  if (documentType === "cpf") return FieldFormatType.CPF;
  if (documentType === "cnpj") return FieldFormatType.CNPJ;
  return null;
}

/** Aplica máscara visual enquanto o usuário digita. */
export function formatFieldValue(
  type: FieldFormatType | MaskName,
  value: string | null | undefined,
): string {
  const formatter = formatters[resolveFieldFormat(type)];
  return formatter(value ?? "");
}

/**
 * Remove formatação para envio à API.
 * CPF, telefone, CEP e data retornam somente dígitos; o telefone sai sem +55.
 * CNPJ preserva letras (alfanumérico RFB).
 */
export function stripFieldValue(
  type: FieldFormatType | MaskName,
  value: string | null | undefined,
): string {
  const format = resolveFieldFormat(type);

  if (format === FieldFormatType.CNPJ) {
    return extractCnpjChars(value);
  }

  if (format === FieldFormatType.PHONE_BR) {
    return extractPhoneBrDigits(value);
  }

  return extractDigits(value);
}

export function splitPhoneBr(value: string | null | undefined): {
  phoneAreaCode: string;
  phoneNumber: string;
} {
  const digits = stripFieldValue(FieldFormatType.PHONE_BR, value);

  if (!digits) {
    return { phoneAreaCode: "", phoneNumber: "" };
  }

  return {
    phoneAreaCode: digits.slice(0, 2),
    phoneNumber: digits.slice(2),
  };
}
