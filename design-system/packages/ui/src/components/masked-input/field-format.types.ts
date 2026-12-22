export enum FieldFormatType {
  CPF = "CPF",
  CNPJ = "CNPJ",
  PHONE_BR = "PHONE_BR",
  CEP = "CEP",
  DATE = "DATE",
  DIGITS_ONLY = "DIGITS_ONLY",
}

/** Nome da máscara, como se passa em `mask` no `MaskedInput`. */
export type MaskName = "cpf" | "cnpj" | "phone" | "cep" | "date" | "digits";

export type DocumentFormatType = "cpf" | "cnpj";
