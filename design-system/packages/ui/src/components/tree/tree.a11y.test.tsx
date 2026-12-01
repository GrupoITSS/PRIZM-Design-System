import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tree, TreeItem, TreeItemAction } from "./tree";

function Arvore(props: { onSelect?: (id: string) => void; defaultExpanded?: string[] }) {
  return (
    <Tree aria-label="Pastas e artigos" defaultExpanded={props.defaultExpanded ?? ["manual"]} onSelect={props.onSelect}>
      <TreeItem
        id="manual"
        label="Manual de uso"
        actions={
          <>
            <TreeItemAction aria-label="Criar em Manual de uso">+</TreeItemAction>
            <TreeItemAction menu aria-label="Mais opções de Manual de uso">⋮</TreeItemAction>
          </>
        }
      >
        <TreeItem id="primeiros" label="Primeiros passos">
          <TreeItem id="acesso" label="Acesso" />
        </TreeItem>
        <TreeItem id="relatorios" label="Relatórios" />
      </TreeItem>
      <TreeItem id="treinamento" label="Treinamento">
        <TreeItem id="avaliacao" label="Avaliação" />
      </TreeItem>
    </Tree>
  );
}

const item = (name: string) => screen.getByRole("treeitem", { name: new RegExp(`^${name}`) });
const key = (k: string, extra: Partial<KeyboardEventInit> = {}) =>
  fireEvent.keyDown(document.activeElement as Element, { key: k, ...extra });

describe("Tree · padrão tree do WAI-ARIA (etapa 4, 01/12/2026)", () => {
  it("expõe tree, treeitem, group, nível, aberto e escolhido", () => {
    render(<Arvore />);
    expect(screen.getByRole("tree", { name: "Pastas e artigos" })).toBeInTheDocument();
    const manual = item("Manual de uso");
    expect(manual).toHaveAttribute("aria-level", "1");
    expect(manual).toHaveAttribute("aria-expanded", "true");
    expect(item("Relatórios")).toHaveAttribute("aria-level", "2");
    expect(item("Relatórios")).not.toHaveAttribute("aria-expanded");
    expect(screen.getAllByRole("group")).toHaveLength(1);
    expect(screen.queryByRole("treeitem", { name: /^Acesso/ })).not.toBeInTheDocument();
  });

  it("uma parada de Tab: só um item com tabIndex 0", () => {
    render(<Arvore />);
    const zeros = screen.getAllByRole("treeitem").filter((el) => el.tabIndex === 0);
    expect(zeros).toHaveLength(1);
    expect(zeros[0]).toBe(item("Manual de uso"));
  });

  it("setas, Home e End andam entre as linhas visíveis", () => {
    render(<Arvore />);
    act(() => item("Manual de uso").focus());
    key("ArrowDown");
    expect(item("Primeiros passos")).toHaveFocus();
    key("ArrowDown");
    expect(item("Relatórios")).toHaveFocus();
    key("End");
    expect(item("Treinamento")).toHaveFocus();
    key("Home");
    expect(item("Manual de uso")).toHaveFocus();
    key("ArrowUp");
    expect(item("Manual de uso")).toHaveFocus();
  });

  it("direita abre a pasta e entra nela; esquerda fecha ou volta ao pai", () => {
    render(<Arvore />);
    act(() => item("Primeiros passos").focus());
    key("ArrowRight");
    expect(item("Primeiros passos")).toHaveAttribute("aria-expanded", "true");
    key("ArrowRight");
    expect(item("Acesso")).toHaveFocus();
    key("ArrowLeft");
    expect(item("Primeiros passos")).toHaveFocus();
    key("ArrowLeft");
    expect(item("Primeiros passos")).toHaveAttribute("aria-expanded", "false");
    key("ArrowLeft");
    expect(item("Manual de uso")).toHaveFocus();
  });

  it("Enter e Espaço escolhem o item, com aria-selected", () => {
    const onSelect = vi.fn();
    render(<Arvore onSelect={onSelect} />);
    act(() => item("Relatórios").focus());
    key("Enter");
    expect(onSelect).toHaveBeenCalledWith("relatorios");
    expect(item("Relatórios")).toHaveAttribute("aria-selected", "true");
    key("ArrowUp");
    key(" ");
    expect(onSelect).toHaveBeenLastCalledWith("primeiros");
  });

  it("a primeira letra pula para o próximo nome que começa com ela", () => {
    render(<Arvore />);
    act(() => item("Manual de uso").focus());
    key("t");
    expect(item("Treinamento")).toHaveFocus();
  });

  it("ações ficam fora do Tab e Shift+F10 aciona o menu da linha (decisão 3)", () => {
    render(<Arvore />);
    const mais = screen.getByRole("button", { name: "Mais opções de Manual de uso" });
    expect(mais).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("button", { name: "Criar em Manual de uso" })).toHaveAttribute("tabindex", "-1");
    const onKey = vi.fn();
    mais.addEventListener("keydown", onKey);
    act(() => item("Manual de uso").focus());
    key("F10", { shiftKey: true });
    expect(mais).toHaveFocus();
    expect(onKey).toHaveBeenCalled();
    // Menu fechado devolve o foco ao botão: ele volta para a linha.
    act(() => item("Relatórios").focus());
    act(() => mais.focus());
    expect(item("Manual de uso")).toHaveFocus();
  });

  it("linha nova em edição: Enter salva, Esc cancela, sem mexer na árvore", () => {
    const onRename = vi.fn();
    const onCancel = vi.fn();
    render(
      <Tree aria-label="Pastas">
        <TreeItem id="nova" label="" folder editing onRename={onRename} onCancelEdit={onCancel} />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    expect(campo).toHaveFocus();
    fireEvent.change(campo, { target: { value: "Contratos" } });
    fireEvent.keyDown(campo, { key: "Enter" });
    expect(onRename).toHaveBeenCalledWith("Contratos");
    fireEvent.keyDown(campo, { key: "Escape" });
    expect(onCancel).toHaveBeenCalled();
  });

  it("ícones decorativos ficam fora da leitura", () => {
    const { container } = render(<Arvore />);
    for (const svg of container.querySelectorAll("svg")) {
      expect(svg.closest('[aria-hidden="true"]')).not.toBeNull();
    }
  });

  it("avisa no console quando a árvore não tem nome", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(
      <Tree>
        <TreeItem id="a" label="A" />
      </Tree>,
    );
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Tree: sem nome acessível"));
    warn.mockRestore();
  });
});
