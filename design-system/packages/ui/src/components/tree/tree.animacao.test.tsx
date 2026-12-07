import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tree, TreeItem } from "./tree";
import { treeGroupWrapperStyles, treeItemChevronStyles } from "./tree.styles";

// Pedido 15 do CMS: animar a altura do grupo de filhos ao abrir e ao fechar.
function Arvore({ defaultExpanded = [] as string[] }) {
  return (
    <Tree aria-label="Pastas" defaultExpanded={defaultExpanded}>
      <TreeItem id="docs" label="Documentos">
        <TreeItem id="a" label="Arquivo A" />
      </TreeItem>
      <TreeItem id="outros" label="Outros" />
    </Tree>
  );
}

const wrapper = () => document.querySelector<HTMLElement>("[data-slot=tree-group-wrapper]");
const linha = (nome: string) =>
  screen.getByRole("treeitem", { name: new RegExp(`^${nome}`) }).querySelector<HTMLElement>(
    "[data-slot=tree-item-row]",
  ) as HTMLElement;
const item = (nome: string) => screen.getByRole("treeitem", { name: new RegExp(`^${nome}`) });
const key = (k: string) => fireEvent.keyDown(document.activeElement as Element, { key: k });

describe("Tree · animação de expandir e recolher", () => {
  it("já aberto na montagem (defaultExpanded): nasce aberto, sem animar", () => {
    render(<Arvore defaultExpanded={["docs"]} />);
    expect(wrapper()).toHaveAttribute("data-state", "open");
    expect(wrapper()).not.toHaveAttribute("inert");
  });

  it("abrir: o grupo monta fechado e abre depois, para a transição ter de onde partir", async () => {
    render(<Arvore />);
    expect(wrapper()).toBeNull();
    fireEvent.click(linha("Documentos"));
    expect(wrapper()).toHaveAttribute("data-state", "closed");
    await waitFor(() => expect(wrapper()).toHaveAttribute("data-state", "open"));
    expect(wrapper()).not.toHaveAttribute("inert");
  });

  it("fechar: o grupo fica no DOM, fechando e inerte, e sai no fim da transição", async () => {
    render(<Arvore defaultExpanded={["docs"]} />);
    fireEvent.click(linha("Documentos"));
    expect(wrapper()).toHaveAttribute("data-state", "closed");
    expect(wrapper()).toHaveAttribute("inert");
    // Sem `transitionend` (jsdom não anima), o prazo de segurança tira o grupo.
    await waitFor(() => expect(wrapper()).toBeNull(), { timeout: 1500 });
  });

  it("o `transitionend` do grupo que fecha tira o grupo do DOM", () => {
    render(<Arvore defaultExpanded={["docs"]} />);
    fireEvent.click(linha("Documentos"));
    const w = wrapper() as HTMLElement;
    const ev = new Event("transitionend", { bubbles: true });
    Object.assign(ev, { propertyName: "grid-template-rows" });
    act(() => {
      w.dispatchEvent(ev);
    });
    expect(wrapper()).toBeNull();
  });

  it("reabrir durante a saída volta a abrir, sem perder o grupo", async () => {
    render(<Arvore defaultExpanded={["docs"]} />);
    fireEvent.click(linha("Documentos"));
    fireEvent.click(linha("Documentos"));
    await waitFor(() => expect(wrapper()).toHaveAttribute("data-state", "open"));
    expect(wrapper()).not.toHaveAttribute("inert");
    expect(screen.getByRole("treeitem", { name: /^Arquivo A/ })).toBeInTheDocument();
  });

  it("teclado: os filhos que estão saindo não entram na navegação", () => {
    render(<Arvore defaultExpanded={["docs"]} />);
    act(() => item("Documentos").focus());
    key("ArrowLeft"); // fecha Documentos; Arquivo A ainda está no DOM, saindo
    expect(screen.getByRole("treeitem", { name: /^Arquivo A/, hidden: true })).toBeInTheDocument();
    key("ArrowDown");
    expect(item("Outros")).toHaveFocus();
  });

  it("respeita prefers-reduced-motion e usa os tokens de motion do DS", () => {
    expect(treeGroupWrapperStyles).toContain("motion-reduce:transition-none");
    expect(treeGroupWrapperStyles).toContain("duration-base");
    expect(treeGroupWrapperStyles).toContain("data-[state=open]:ease-out");
    expect(treeGroupWrapperStyles).toContain("ease-in");
    expect(treeItemChevronStyles).toContain("duration-base");
    expect(treeItemChevronStyles).toContain("motion-reduce:transition-none");
    expect(treeItemChevronStyles).not.toContain("duration-200");
  });
});
