import type { InputProps } from "../input";
import type { MaskName } from "./field-format.types";
import type { MaskTypeEnum } from "./mask.constants";

/**
 * Props do MaskedInput: as do `Input` mais a máscara.
 *
 * A mensagem de erro não é prop daqui: use `Field` com `FieldError` e `aria-invalid` no campo,
 * como no `Input`.
 */
export type MaskedInputProps = InputProps & {
  /**
   * Formato aplicado enquanto a pessoa digita: `"cpf"`, `"cnpj"`, `"phone"`, `"cep"`,
   * `"date"` ou `"digits"`. O `MaskTypeEnum` está obsoleto.
   */
  mask: MaskName | MaskTypeEnum;
};
