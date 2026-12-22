import { FieldFormatType } from "./field-format.types";

/**
 * @deprecated Passe o nome da máscara direto: `mask="cpf"`, `"cnpj"`, `"phone"`, `"cep"`,
 * `"date"` ou `"digits"`. O enum continua funcionando.
 */
export enum MaskTypeEnum {
  CNPJ = FieldFormatType.CNPJ,
  CPF = FieldFormatType.CPF,
  PHONE_BR = FieldFormatType.PHONE_BR,
  CEP = FieldFormatType.CEP,
  JUST_NUMBER = FieldFormatType.DIGITS_ONLY,
}
