import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ButtonGroup } from "./button-group";

describe("ButtonGroup (PRIZM / shadcn)", () => {
  it("renderiza botões via prop buttons (API simplificada)", () => {
    render(
      <ButtonGroup
        aria-label="Actions"
        buttons={[
          { label: "Save", onClick: () => {} },
          { label: "Cancel", onClick: () => {} },
        ]}
      />,
    );
    expect(screen.getByRole("group", { name: /actions/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
  });

  it("aplica orientation horizontal por padrão", () => {
    const { container } = render(
      <ButtonGroup
        aria-label="Group"
        buttons={[
          { label: "A", onClick: () => {} },
          { label: "B", onClick: () => {} },
        ]}
      />,
    );
    const group = container.querySelector("[data-slot=button-group]");
    expect(group).toHaveAttribute("data-orientation", "horizontal");
  });

  it("aplica orientation vertical quando informado", () => {
    const { container } = render(
      <ButtonGroup
        aria-label="Group"
        orientation="vertical"
        buttons={[
          { label: "A", onClick: () => {} },
          { label: "B", onClick: () => {} },
        ]}
      />,
    );
    const group = container.querySelector("[data-slot=button-group]");
    expect(group).toHaveAttribute("data-orientation", "vertical");
  });

  it("chama onClick de cada botão quando clicado", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    render(
      <ButtonGroup
        aria-label="Actions"
        buttons={[
          { label: "Save", onClick: onSave },
          { label: "Cancel", onClick: onCancel },
        ]}
      />,
    );
    screen.getByRole("button", { name: /save/i }).click();
    expect(onSave).toHaveBeenCalledTimes(1);
    screen.getByRole("button", { name: /cancel/i }).click();
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("renderiza text quando informado", () => {
    render(
      <ButtonGroup
        aria-label="Group"
        text="Label"
        buttons={[{ label: "Action", onClick: () => {} }]}
      />,
    );
    expect(screen.getByText("Label")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /action/i })).toBeInTheDocument();
  });

  it("renderiza children quando não há buttons (composição)", () => {
    render(
      <ButtonGroup aria-label="Composition">
        <button type="button">Custom</button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group", { name: /composition/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /custom/i })).toBeInTheDocument();
  });

  it("respeita variant e disabled nos itens de buttons", () => {
    render(
      <ButtonGroup
        aria-label="Group"
        buttons={[
          { label: "Primary", variant: "default", onClick: () => {} },
          { label: "Disabled", disabled: true, onClick: () => {} },
        ]}
      />,
    );
    const primary = screen.getByRole("button", { name: /primary/i });
    const disabled = screen.getByRole("button", { name: /disabled/i });
    expect(primary).not.toBeDisabled();
    expect(disabled).toBeDisabled();
  });

  describe("pendências de acessibilidade de 18/11/2026", () => {
    it("avisa no console quando o grupo não tem nome (pendência 1)", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<ButtonGroup buttons={[{ label: "A" }, { label: "B" }]} />);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("ButtonGroup: grupo sem nome acessível"));
      warn.mockRestore();
    });

    it("não avisa com aria-label nem com aria-labelledby", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(
        <>
          <ButtonGroup aria-label="Ações" buttons={[{ label: "A" }]} />
          <span id="titulo">Formato</span>
          <ButtonGroup aria-labelledby="titulo">
            <button type="button">B</button>
          </ButtonGroup>
        </>,
      );
      expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("ButtonGroup:"));
      expect(screen.getByRole("group", { name: "Formato" })).toBeInTheDocument();
      warn.mockRestore();
    });

    it("dá nome ao botão só de ícone pelo aria-label do item (pendência 2)", () => {
      render(
        <ButtonGroup
          aria-label="Zoom"
          buttons={[
            { label: <svg aria-hidden="true" />, "aria-label": "Reduzir", size: "icon" },
            { label: <svg aria-hidden="true" />, "aria-label": "Ampliar", size: "icon" },
          ]}
        />,
      );
      expect(screen.getByRole("button", { name: "Reduzir" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Ampliar" })).toBeInTheDocument();
    });

    it("põe separador sozinho quando nenhum botão é outline (pendência 4)", () => {
      const { container } = render(
        <ButtonGroup aria-label="Cheio" buttons={[{ label: "A" }, { label: "B" }, { label: "C" }]} />,
      );
      expect(container.querySelectorAll("[data-slot=button-group-separator]")).toHaveLength(2);
    });

    it("não põe separador no automático quando há botão outline", () => {
      const { container } = render(
        <ButtonGroup
          aria-label="Contorno"
          buttons={[
            { label: "A", variant: "outline" },
            { label: "B", variant: "outline" },
          ]}
        />,
      );
      expect(container.querySelectorAll("[data-slot=button-group-separator]")).toHaveLength(0);
    });

    it("respeita separatorBetween explícito", () => {
      const { container, rerender } = render(
        <ButtonGroup aria-label="G" separatorBetween={false} buttons={[{ label: "A" }, { label: "B" }]} />,
      );
      expect(container.querySelectorAll("[data-slot=button-group-separator]")).toHaveLength(0);
      rerender(
        <ButtonGroup
          aria-label="G"
          separatorBetween
          buttons={[
            { label: "A", variant: "outline" },
            { label: "B", variant: "outline" },
          ]}
        />,
      );
      expect(container.querySelectorAll("[data-slot=button-group-separator]")).toHaveLength(1);
    });

    it("cor do separador pela variante do botão anterior (pendência 3)", () => {
      const { container } = render(
        <ButtonGroup
          aria-label="Secundário"
          buttons={[
            { label: "A", variant: "secondary" },
            { label: "B", variant: "secondary" },
          ]}
        />,
      );
      const sep = container.querySelector("[data-slot=button-group-separator]");
      expect(sep?.previousElementSibling).toHaveAttribute("data-variant", "secondary");
      expect(sep?.className).toContain("bg-border");
      expect(sep?.className).toContain("[[data-variant=default]+&]:bg-primary-foreground/20");
    });
  });
});

describe("pedido 15 do CMS: botão dentro do envoltório do Tooltip", () => {
  it("os cantos e a borda alcançam o botão dentro do <span>", async () => {
    const { Button } = await import("../button");
    const { ButtonGroupSeparator } = await import("./button-group");
    const { Tooltip } = await import("../tooltip");
    const { container } = render(
      <ButtonGroup aria-label="Artigo">
        <Tooltip content="Salvar rascunho">
          <span>
            <Button disabled>Salvar</Button>
          </span>
        </Tooltip>
        <ButtonGroupSeparator />
        <Tooltip content="Publicar">
          <span>
            <Button>Publicar</Button>
          </span>
        </Tooltip>
      </ButtonGroup>,
    );
    const grupo = container.querySelector("[data-slot=button-group]") as HTMLElement;
    // As classes do grupo valem para o botão dentro do filho direto.
    expect(grupo).toHaveClass(
      "[&>*:not(:first-child)>[data-slot=button]]:rounded-l-none",
      "[&>*:not(:last-child)>[data-slot=button]]:rounded-r-none",
    );
    const salvar = screen.getByRole("button", { name: "Salvar" });
    const publicar = screen.getByRole("button", { name: "Publicar" });
    expect(grupo.querySelectorAll(":scope > *:not(:last-child) > [data-slot=button]")).toContain(
      salvar,
    );
    expect(grupo.querySelectorAll(":scope > *:not(:first-child) > [data-slot=button]")).toContain(
      publicar,
    );
    // O separador lê a variante do botão de dentro do envoltório anterior.
    const separador = container.querySelector("[data-slot=button-group-separator]") as HTMLElement;
    expect(separador).toHaveClass("[*:has(>[data-variant=default])+&]:bg-primary-foreground/20");
    expect(separador.previousElementSibling?.matches(":has(> [data-variant=default])")).toBe(true);
    // Vertical, a altura é auto para o self-stretch esticar a linha (antes, h-full deixava 1px).
    expect(separador).toHaveAttribute("data-orientation", "vertical");
    expect(separador).toHaveClass("data-[orientation=vertical]:h-auto");
  });
});

describe("pedido 18 do CMS: Input com startIcon no grupo", () => {
  it("o campo dentro do input-with-icon recebe cantos, borda e flex-1 do grupo", async () => {
    const { Button } = await import("../button");
    const { Input } = await import("../input");
    const { container } = render(
      <ButtonGroup aria-label="Busca">
        <Input aria-label="Buscar" startIcon={<span>lupa</span>} />
        <Button variant="outline">Avançada</Button>
      </ButtonGroup>,
    );
    const grupo = container.querySelector("[data-slot=button-group]") as HTMLElement;
    const envoltorio = container.querySelector("[data-slot=input-with-icon]") as HTMLElement;
    const campo = screen.getByRole("textbox", { name: "Buscar" });
    expect(envoltorio.parentElement).toBe(grupo);
    expect(grupo).toHaveClass(
      "[&>[data-slot=input-with-icon]]:flex-1",
      "[&>*:not(:last-child)>input]:rounded-r-none",
    );
    expect(grupo.querySelectorAll(":scope > *:not(:last-child) > input")).toContain(campo);
  });
});

describe("Escolher arquivo: botão como rótulo e campo somente leitura", () => {
  async function montar() {
    const { Button } = await import("../button");
    const { Input } = await import("../input");
    return render(
      <ButtonGroup aria-label="Escolher arquivo">
        <Button variant="outline" asChild>
          <label>
            <input type="file" data-testid="arquivo" className="sr-only" aria-describedby="nome" />
            Escolher arquivo
          </label>
        </Button>
        <Input id="nome" readOnly aria-label="Arquivo escolhido" placeholder="Nenhum arquivo escolhido" />
      </ButtonGroup>,
    );
  }

  it("o rótulo é o botão do grupo e leva ao input de arquivo", async () => {
    const { container } = await montar();
    const rotulo = container.querySelector("label") as HTMLLabelElement;
    const arquivo = screen.getByTestId("arquivo");
    expect(rotulo).toHaveAttribute("data-slot", "button");
    expect(rotulo.control).toBe(arquivo);
    expect(arquivo).toHaveClass("sr-only");
    expect(arquivo).toHaveAttribute("aria-describedby", "nome");
  });

  it("o campo é somente leitura e o grupo põe o anel no rótulo quando o input recebe foco", async () => {
    const { container } = await montar();
    expect(screen.getByRole("textbox", { name: "Arquivo escolhido" })).toHaveAttribute("readonly");
    const grupo = container.querySelector("[data-slot=button-group]") as HTMLElement;
    const rotulo = container.querySelector("label") as HTMLElement;
    expect(grupo).toHaveClass("[&>*:has(>input:focus-visible)]:z-10");
    expect(rotulo.matches(":has(> input)")).toBe(true);
    // Os cantos de dentro vêm do grupo: o rótulo é filho direto e não é o último.
    expect(grupo).toHaveClass("[&>*:not(:last-child)]:rounded-r-none");
    expect(grupo.querySelectorAll(":scope > *:not(:last-child)")).toContain(rotulo);
  });

  it("escolher um arquivo dispara o change no input, de onde o app lê o nome", async () => {
    await montar();
    const arquivo = screen.getByTestId("arquivo") as HTMLInputElement;
    const onChange = vi.fn();
    arquivo.addEventListener("change", onChange);
    const f = new File(["x"], "relatorio.pdf", { type: "application/pdf" });
    fireEvent.change(arquivo, { target: { files: [f] } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(arquivo.files?.[0].name).toBe("relatorio.pdf");
  });
});
