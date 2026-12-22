import * as React from "react";
import { Input } from "../input";
import { FieldFormatType } from "./field-format.types";
import { formatFieldValue, resolveFieldFormat } from "./field-format.utils";
import { applyMask } from "./mask-caret.utils";
import type { MaskedInputProps } from "./masked-input.types";

type NativeValue = MaskedInputProps["value"];

/** Teclado do celular e correção automática por formato. O CNPJ aceita letras. */
function keyboardProps(
  format: FieldFormatType,
): Pick<MaskedInputProps, "autoCapitalize" | "autoCorrect" | "inputMode" | "spellCheck"> {
  if (format === FieldFormatType.CNPJ) {
    return { autoCapitalize: "characters", autoCorrect: "off", spellCheck: false };
  }
  return { inputMode: format === FieldFormatType.PHONE_BR ? "tel" : "numeric" };
}

/**
 * Input que formata o valor enquanto a pessoa digita: CPF, CNPJ, telefone, CEP, data ou
 * só números. A aparência, os tamanhos e os estados são os do `Input`.
 *
 * Ele formata, mas não valida: um CPF com dígito errado passa. Valide no formulário e mostre
 * a mensagem com `FieldError`, dentro do `Field`.
 *
 * Uso recomendado:
 * ```tsx
 * <MaskedInput mask="cpf" value={cpf} onChange={(e) => setCpf(e.target.value)} />
 * ```
 * O `onChange` recebe o valor formatado. Para enviar à API sem pontuação, use
 * `stripFieldValue("cpf", cpf)`.
 */
function MaskedInput({
  mask,
  type = "text",
  value,
  defaultValue,
  onChange,
  ref,
  ...props
}: MaskedInputProps & { ref?: React.Ref<HTMLInputElement> }) {
  const format = resolveFieldFormat(mask);
  const formatted = (v: NativeValue) => (v == null ? undefined : formatFieldValue(format, String(v)));

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const { inputType, data } = event.nativeEvent as Partial<InputEvent>;
    const next = applyMask({
      format,
      raw: input.value,
      caret: input.selectionStart,
      inputType,
      data,
    });

    if (input.value !== next.value) {
      input.value = next.value;
      if (next.caret !== null) input.setSelectionRange(next.caret, next.caret);
    }
    onChange?.(event);
  };

  return (
    <Input
      {...keyboardProps(format)}
      {...props}
      ref={ref}
      type={type}
      {...(value !== undefined && { value: formatted(value) ?? "" })}
      {...(defaultValue !== undefined && { defaultValue: formatted(defaultValue) })}
      onChange={handleChange}
    />
  );
}

MaskedInput.displayName = "MaskedInput";

export { MaskedInput };
