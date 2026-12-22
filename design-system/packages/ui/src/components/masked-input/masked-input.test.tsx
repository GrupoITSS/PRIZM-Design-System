import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Input } from "../input";
import { FieldFormatType, type MaskName } from "./field-format.types";
import { formatFieldValue, splitPhoneBr, stripFieldValue } from "./field-format.utils";
import { applyMask } from "./mask-caret.utils";
import { MaskTypeEnum } from "./mask.constants";
import { MaskedInput } from "./masked-input";

const campo = () => screen.getByRole<HTMLInputElement>("textbox");

/** Edição com o cursor marcado por `|` em `raw`; devolve o resultado no mesmo formato. */
function editar(format: FieldFormatType, raw: string, inputType?: string, data?: string) {
  const caret = raw.indexOf("|");
  const r = applyMask({ format, raw: raw.replace("|", ""), caret, inputType, data });
  return `${r.value.slice(0, r.caret ?? 0)}|${r.value.slice(r.caret ?? 0)}`;
}

describe("máscaras", () => {
  it.each<[MaskName, string, string]>([
    ["cpf", "12345678909", "123.456.789-09"],
    ["cnpj", "12abc34501de35", "12.ABC.345/01DE-35"],
    ["phone", "62999998888", "(62) 99999-8888"],
    ["phone", "6233334444", "(62) 3333-4444"],
    ["cep", "74000000", "74000-000"],
    ["date", "22122026", "22/12/2026"],
    ["digits", "a1b2", "12"],
  ])("%s: %s vira %s", (mask, entrada, saida) => {
    expect(formatFieldValue(mask, entrada)).toBe(saida);
    expect(formatFieldValue(mask, saida)).toBe(saida);
  });

  it.each(["+55 62 99999-8888", "5562999998888", "062999998888", "+55 (62) 99999-8888", "+55 062 99999-8888"])(
    "telefone: %s perde o código do país e o zero",
    (entrada) => {
      expect(formatFieldValue("phone", entrada)).toBe("(62) 99999-8888");
      expect(stripFieldValue("phone", entrada)).toBe("62999998888");
      expect(splitPhoneBr(entrada)).toEqual({ phoneAreaCode: "62", phoneNumber: "999998888" });
    },
  );

  it("telefone: o DDD 55 fica", () => {
    expect(formatFieldValue("phone", "55999998888")).toBe("(55) 99999-8888");
    expect(formatFieldValue("phone", "(55) 99999-88887")).toBe("(55) 99999-8888");
  });

  it("data: aceita o formato da API", () => {
    expect(formatFieldValue("date", "2026-12-22")).toBe("22/12/2026");
    expect(formatFieldValue("date", "2026-12-22T00:00:00Z")).toBe("22/12/2026");
  });
});

describe("cursor", () => {
  it("fica onde a pessoa apagou e digitou", () => {
    expect(editar(FieldFormatType.CPF, "123.|56.789-09", "deleteContentBackward")).toBe("123|.567.890-9");
    expect(editar(FieldFormatType.CPF, "1239|.567.890-9", "insertText", "9")).toBe("123.9|56.789-09");
  });

  it("no fim, continua no fim", () => {
    expect(editar(FieldFormatType.CPF, "1234|", "insertText", "4")).toBe("123.4|");
  });

  it("campo cheio ignora a tecla a mais", () => {
    expect(editar(FieldFormatType.CPF, "129|3.456.789-09", "insertText", "9")).toBe("12|3.456.789-09");
    expect(editar(FieldFormatType.PHONE_BR, "(55) 99999-88887|", "insertText", "7")).toBe("(55) 99999-8888|");
  });

  it("valor inserido inteiro pela sugestão do teclado não se perde", () => {
    const fone = "+55 62 99999-8888";
    expect(editar(FieldFormatType.PHONE_BR, `${fone}|`, "insertText", fone)).toBe("(62) 99999-8888|");
  });

  it("Delete em cima da pontuação passa por ela", () => {
    expect(editar(FieldFormatType.CPF, "123|456.789-09", "deleteContentForward")).toBe("123.|456.789-09");
  });

  it("letra recusada não move o cursor", () => {
    expect(editar(FieldFormatType.CPF, "12a|3.456", "insertText", "a")).toBe("12|3.456");
  });
});

describe("MaskedInput", () => {
  it("formata ao digitar e entrega o valor formatado no onChange", () => {
    const onChange = vi.fn<(v: string) => void>();
    render(<MaskedInput mask="cpf" onChange={(e) => onChange(e.target.value)} />);
    fireEvent.change(campo(), { target: { value: "12345678909" } });
    expect(campo()).toHaveValue("123.456.789-09");
    expect(onChange).toHaveBeenCalledWith("123.456.789-09");
  });

  it("formata o valor inicial, controlado ou não", () => {
    const { unmount } = render(<MaskedInput mask="cep" defaultValue="74000000" />);
    expect(campo()).toHaveValue("74000-000");
    unmount();
    render(<MaskedInput mask="cpf" value="12345678909" onChange={() => undefined} />);
    expect(campo()).toHaveValue("123.456.789-09");
  });

  it("funciona com o estado guardado sem pontuação", () => {
    function SoDigitos() {
      const [v, setV] = useState("");
      return <MaskedInput mask="cpf" value={v} onChange={(e) => setV(stripFieldValue("cpf", e.target.value))} />;
    }
    render(<SoDigitos />);
    fireEvent.change(campo(), { target: { value: "1234" } });
    expect(campo()).toHaveValue("123.4");
  });

  it("aceita o MaskTypeEnum antigo", () => {
    render(<MaskedInput mask={MaskTypeEnum.PHONE_BR} defaultValue="62999998888" />);
    expect(campo()).toHaveValue("(62) 99999-8888");
  });

  it.each<[MaskName, string | null]>([
    ["cpf", "numeric"],
    ["cep", "numeric"],
    ["date", "numeric"],
    ["digits", "numeric"],
    ["phone", "tel"],
    ["cnpj", null],
  ])("%s: teclado do celular %s", (mask, inputMode) => {
    render(<MaskedInput mask={mask} />);
    expect(campo().getAttribute("inputmode")).toBe(inputMode);
  });

  it("tem as mesmas classes do Input", () => {
    render(
      <>
        <Input aria-label="a" size="sm" />
        <MaskedInput aria-label="b" size="sm" mask="cpf" />
      </>,
    );
    expect(screen.getByLabelText("b").className).toBe(screen.getByLabelText("a").className);
  });
});
