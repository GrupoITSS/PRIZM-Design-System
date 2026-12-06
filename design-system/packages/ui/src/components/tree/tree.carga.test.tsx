import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { Tree, TreeItem } from "./tree";

// Pedido 9 do CMS, parte (b): carga sob demanda e criação.
describe("Tree · carga sob demanda", () => {
  it("onExpand avisa a pasta que abriu; não avisa ao fechar", () => {
    const onExpand = vi.fn();
    render(
      <Tree aria-label="Pastas" onExpand={onExpand}>
        <TreeItem id="docs" label="Documentos" folder />
      </Tree>,
    );
    const linha = document.querySelector("[data-slot=tree-item-row]") as HTMLElement;
    fireEvent.click(linha);
    expect(onExpand).toHaveBeenCalledWith("docs");
    fireEvent.click(linha);
    expect(onExpand).toHaveBeenCalledTimes(1);
  });

  it("onExpand também pela seta para a direita", () => {
    const onExpand = vi.fn();
    render(
      <Tree aria-label="Pastas" onExpand={onExpand}>
        <TreeItem id="docs" label="Documentos" folder />
      </Tree>,
    );
    const item = screen.getByRole("treeitem", { name: "Documentos" });
    item.focus();
    fireEvent.keyDown(item, { key: "ArrowRight" });
    expect(onExpand).toHaveBeenCalledWith("docs");
  });

  it("loading: 'Carregando…' no lugar dos filhos, fora da navegação, e aria-busy", () => {
    render(
      <Tree aria-label="Pastas" defaultExpanded={["docs"]}>
        <TreeItem id="docs" label="Documentos" folder loading />
      </Tree>,
    );
    const pasta = screen.getByRole("treeitem", { name: "Documentos" });
    expect(pasta).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Carregando…");
    // Só a pasta é treeitem: a linha de carga não entra nas setas.
    expect(screen.getAllByRole("treeitem")).toHaveLength(1);
  });

  it("loading com a pasta fechada não mostra nada", () => {
    render(
      <Tree aria-label="Pastas">
        <TreeItem id="docs" label="Documentos" folder loading />
      </Tree>,
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("error: a mensagem e o botão de tentar de novo", () => {
    const onRetry = vi.fn();
    render(
      <Tree aria-label="Pastas" defaultExpanded={["docs"]}>
        <TreeItem id="docs" label="Documentos" folder error="Não foi possível carregar." onRetry={onRetry} />
      </Tree>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível carregar.");
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("quando os filhos chegam, aparecem no lugar da carga", () => {
    function Exemplo() {
      const [filhos, setFilhos] = React.useState<string[] | null>(null);
      return (
        <Tree aria-label="Pastas" onExpand={() => setFilhos(["Contrato", "Ata"])}>
          <TreeItem id="docs" label="Documentos" folder loading={filhos === null}>
            {filhos?.map((f) => <TreeItem key={f} id={f} label={f} />)}
          </TreeItem>
        </Tree>
      );
    }
    render(<Exemplo />);
    fireEvent.click(document.querySelector("[data-slot=tree-item-row]") as HTMLElement);
    expect(screen.getByRole("treeitem", { name: "Contrato" })).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});

describe("Tree · criação e renomear", () => {
  it("linha nova: o campo começa vazio; Enter cria", () => {
    const onRename = vi.fn();
    render(
      <Tree aria-label="Pastas">
        <TreeItem id="nova" label="" folder editing onRename={onRename} />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    expect(campo).toHaveValue("");
    fireEvent.change(campo, { target: { value: "Contratos" } });
    fireEvent.keyDown(campo, { key: "Enter" });
    expect(onRename).toHaveBeenCalledWith("Contratos");
  });

  it("renomear: o campo começa com o nome; sair sem mudar cancela", () => {
    const onRename = vi.fn();
    const onCancelEdit = vi.fn();
    render(
      <Tree aria-label="Pastas">
        <TreeItem id="docs" label="Documentos" editing onRename={onRename} onCancelEdit={onCancelEdit} />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    expect(campo).toHaveValue("Documentos");
    fireEvent.blur(campo);
    expect(onRename).not.toHaveBeenCalled();
    expect(onCancelEdit).toHaveBeenCalledTimes(1);
  });

  it("renomear: ao entrar em edição depois, o campo pega o nome atual", () => {
    const { rerender } = render(
      <Tree aria-label="Pastas">
        <TreeItem id="docs" label="Documentos" />
      </Tree>,
    );
    rerender(
      <Tree aria-label="Pastas">
        <TreeItem id="docs" label="Documentos" editing />
      </Tree>,
    );
    expect(screen.getByRole("textbox", { name: "Nome" })).toHaveValue("Documentos");
  });
});

describe("Tree · hover da ação da linha", () => {
  it("o botão de ação usa o accent com véu, não o accent da linha", async () => {
    const { TreeItemAction } = await import("./tree");
    render(
      <Tree aria-label="Pastas">
        <TreeItem
          id="docs"
          label="Documentos"
          actions={<TreeItemAction aria-label="Mais opções">…</TreeItemAction>}
        />
      </Tree>,
    );
    const botao = screen.getByRole("button", { name: "Mais opções" });
    expect(botao).toHaveClass(
      "hover:bg-[color-mix(in_srgb,var(--prizm-color-accent),var(--prizm-color-foreground)_10%)]",
    );
    expect(botao).not.toHaveClass("hover:bg-accent");
  });
});
