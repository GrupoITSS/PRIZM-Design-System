import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Tree, TreeItem } from "./tree";
import { splitHighlight } from "./tree.utils";

beforeAll(() => {
  // A seta do Tooltip mede com ResizeObserver, que o jsdom não tem.
  if (!("ResizeObserver" in globalThis)) {
    (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

// Pedido 9 do CMS, parte (a): os itens da árvore do portal.
describe("Tree · itens do portal", () => {
  it("description: segunda linha, lida como descrição do item", () => {
    render(
      <Tree aria-label="Artigos">
        <TreeItem id="a1" label="Instalação" description={<span className="font-mono">ART-0042</span>} />
      </Tree>,
    );
    const item = screen.getByRole("treeitem", { name: "Instalação" });
    expect(item).toHaveAccessibleDescription("ART-0042");
    const linha = item.querySelector("[data-slot=tree-item-row]") as HTMLElement;
    expect(linha).toHaveClass("h-auto", "min-h-8");
  });

  it("sem description, a linha continua com 32px", () => {
    render(
      <Tree aria-label="Artigos">
        <TreeItem id="a1" label="Instalação" />
      </Tree>,
    );
    const linha = document.querySelector("[data-slot=tree-item-row]") as HTMLElement;
    expect(linha).not.toHaveClass("h-auto");
    expect(document.querySelector("[data-slot=tree-item-description]")).toBeNull();
  });

  it("highlight: realça o trecho que casa, sem diferenciar maiúscula nem acento", () => {
    render(
      <Tree aria-label="Artigos" highlight="acao">
        <TreeItem id="a1" label="Configuração da Ação" />
        <TreeItem id="a2" label="Usuários" />
      </Tree>,
    );
    const marcas = document.querySelectorAll("[data-slot=tree-item-highlight]");
    expect(Array.from(marcas).map((m) => m.textContent)).toEqual(["ação", "Ação"]);
    // O nome acessível continua o rótulo inteiro.
    expect(screen.getByRole("treeitem", { name: "Configuração da Ação" })).toBeInTheDocument();
  });

  it("tooltip: a dica do Prizm na linha", async () => {
    render(
      <Tree aria-label="Artigos">
        <TreeItem id="a1" label="Instalação" tooltip="Instalação do pacote · ART-0042" />
      </Tree>,
    );
    const linha = document.querySelector("[data-slot=tree-item-row]") as HTMLElement;
    fireEvent.focus(linha);
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Instalação do pacote · ART-0042");
  });

  it("scrollToSelected: rola até o escolhido quando ele muda", () => {
    const rolar = vi.fn();
    Element.prototype.scrollIntoView = rolar;
    const arvore = (selected: string) => (
      <Tree aria-label="Artigos" selected={selected} defaultExpanded={["p"]} scrollToSelected>
        <TreeItem id="p" label="Pasta">
          <TreeItem id="a1" label="Um" />
          <TreeItem id="a2" label="Dois" />
        </TreeItem>
      </Tree>
    );
    const { rerender } = render(arvore("a1"));
    rerender(arvore("a2"));
    expect(rolar).toHaveBeenLastCalledWith({ block: "nearest" });
    const ultima = rolar.mock.contexts.at(-1) as HTMLElement;
    expect(ultima.closest("[role=treeitem]")).toHaveAttribute("data-id", "a2");
  });

  it("sem scrollToSelected, não rola", () => {
    const rolar = vi.fn();
    Element.prototype.scrollIntoView = rolar;
    render(
      <Tree aria-label="Artigos" selected="a1">
        <TreeItem id="a1" label="Um" />
      </Tree>,
    );
    expect(rolar).not.toHaveBeenCalled();
  });
});

describe("splitHighlight", () => {
  it("divide nos trechos que casam", () => {
    expect(splitHighlight("Café com café", "cafe")).toEqual([
      { text: "Café", match: true },
      { text: " com ", match: false },
      { text: "café", match: true },
    ]);
  });
  it("busca vazia devolve o rótulo inteiro", () => {
    expect(splitHighlight("Pastas", "  ")).toEqual([{ text: "Pastas", match: false }]);
  });
});
