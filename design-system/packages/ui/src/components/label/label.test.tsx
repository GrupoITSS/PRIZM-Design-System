import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { Label } from "./label";

describe("Label (PRIZM / shadcn)", () => {
  it("renderiza texto do label", () => {
    render(<Label htmlFor="name">Name</Label>);
    const el = screen.getByText("Name");
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("for", "name");
  });

  it("className de quem usa vence as classes base", () => {
    render(<Label className="leading-snug">Nome</Label>);
    const el = screen.getByText("Nome");
    expect(el).toHaveClass("leading-snug");
    expect(el).not.toHaveClass("leading-none");
  });

  it("required mostra o asterisco fora do nome acessível", () => {
    render(
      <>
        <Label htmlFor="email" required>
          Email
        </Label>
        <input id="email" required />
      </>,
    );
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("textbox", { name: "Email" })).toBeRequired();
  });

  it("sem required não mostra o asterisco", () => {
    render(<Label>Nome</Label>);
    expect(screen.queryByText("*")).not.toBeInTheDocument();
  });

  it("clicar no rótulo aciona o campo ligado por htmlFor", () => {
    render(
      <>
        <Label htmlFor="termos">Aceito os termos</Label>
        <input id="termos" type="checkbox" />
      </>,
    );
    fireEvent.click(screen.getByText("Aceito os termos"));
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});

// A seta do Tooltip (Radix) mede o tamanho com ResizeObserver, que o jsdom não tem.
beforeAll(() => {
  if (!("ResizeObserver" in globalThis)) {
    (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe("Label · botão de informação (info)", () => {
  it("sem info, não cria botão nem o grupo", () => {
    render(<Label>Nome</Label>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(document.querySelector("[data-slot=label-group]")).not.toBeInTheDocument();
  });

  it("o botão é irmão do label, não filho (HTML válido)", () => {
    render(
      <Label htmlFor="cpf" info="Só os números.">
        CPF
      </Label>,
    );
    const label = screen.getByText("CPF");
    const botao = screen.getByRole("button", { name: "Informações sobre CPF" });
    expect(label.contains(botao)).toBe(false);
    expect(label.closest("label")?.querySelector("button")).toBeNull();
    expect(label.parentElement).toBe(botao.parentElement);
  });

  it("é type=button, com ícone decorativo, e não muda o nome do campo", () => {
    render(
      <>
        <Label htmlFor="cpf" info="Só os números.">
          CPF
        </Label>
        <input id="cpf" />
      </>,
    );
    const botao = screen.getByRole("button", { name: "Informações sobre CPF" });
    expect(botao).toHaveAttribute("type", "button");
    expect(botao.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("textbox", { name: "CPF" })).toBeInTheDocument();
  });

  it("clicar no botão não foca nem ativa o campo", () => {
    render(
      <>
        <Label htmlFor="aceite" info="Ajuda">
          Aceito
        </Label>
        <input id="aceite" type="checkbox" />
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Informações sobre Aceito" }));
    expect(screen.getByRole("checkbox")).not.toBeChecked();
    expect(screen.getByRole("checkbox")).not.toHaveFocus();
  });

  it("infoLabel vence o nome automático; rótulo que não é texto usa 'Informações'", () => {
    const { rerender } = render(
      <Label info="x" infoLabel="Entenda o CPF">
        CPF
      </Label>,
    );
    expect(screen.getByRole("button", { name: "Entenda o CPF" })).toBeInTheDocument();
    rerender(
      <Label info="x">
        <b>CPF</b>
      </Label>,
    );
    expect(screen.getByRole("button", { name: "Informações" })).toBeInTheDocument();
  });

  it("abre o Tooltip no foco do teclado e liga o botão ao balão", async () => {
    render(<Label info="Só os 11 números.">CPF</Label>);
    const botao = screen.getByRole("button", { name: "Informações sobre CPF" });
    act(() => botao.focus());
    const balao = await screen.findByRole("tooltip", { name: "Só os 11 números." });
    expect(botao).toHaveAttribute("aria-describedby", balao.id);
  });

  it("o asterisco continua dentro do label, antes do botão", () => {
    render(
      <Label required info="x">
        Nome
      </Label>,
    );
    const label = screen.getByText("Nome").closest("label");
    expect(label?.querySelector("[data-slot=label-required]")).not.toBeNull();
    expect(label?.nextElementSibling).toBe(screen.getByRole("button", { name: "Informações sobre Nome" }));
  });

  it("ref e className continuam no <label>", () => {
    const ref = { current: null as HTMLLabelElement | null };
    render(
      <Label ref={ref} className="text-body-xs" info="x">
        Nome
      </Label>,
    );
    expect(ref.current?.tagName).toBe("LABEL");
    expect(ref.current).toHaveClass("text-body-xs");
  });

  it("o grupo repete o peer-disabled só para o <label>, não para o botão", () => {
    render(
      <Label info="x">
        Nome
      </Label>,
    );
    const grupo = document.querySelector("[data-slot=label-group]");
    expect(grupo).toHaveClass("peer-disabled:[&>[data-slot=label]]:opacity-70");
    expect(grupo).toHaveClass("peer-disabled:[&>[data-slot=label]]:cursor-not-allowed");
    expect(grupo).not.toHaveClass("peer-disabled:opacity-70");
  });
});
