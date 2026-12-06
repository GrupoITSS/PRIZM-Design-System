import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tree, TreeItem } from "./tree";
import { positionFor } from "./tree-dnd";

function Arvore(props: Partial<React.ComponentProps<typeof Tree>> & { semMover?: boolean }) {
  const { semMover, ...rest } = props;
  return (
    <Tree aria-label="Conteúdo" defaultExpanded={["manual"]} {...rest}>
      <TreeItem id="manual" label="Manual">
        <TreeItem id="acesso" label="Acesso" />
        <TreeItem id="sub" label="Subpasta" folder />
      </TreeItem>
      <TreeItem id="contratos" label="Contratos" folder />
      <TreeItem id="ata" label="Ata" draggable={!semMover} />
    </Tree>
  );
}

const item = (nome: string) => screen.getByRole("treeitem", { name: nome });
const tecla = (el: HTMLElement, key: string, extra: Record<string, boolean> = {}) => {
  el.focus();
  fireEvent.keyDown(el, { key, ctrlKey: true, ...extra });
};

// Pedido 9 do CMS, parte (c): arrastar e soltar. O arrasto com o ponteiro foi conferido no
// Storybook (o jsdom não mede as linhas); aqui, as regras e o caminho pelo teclado.
describe("Tree · mover pelo teclado", () => {
  it("Ctrl+X no item e Ctrl+V numa pasta: move para dentro", () => {
    const onMove = vi.fn();
    render(<Arvore onMove={onMove} />);
    tecla(item("Ata"), "x");
    expect(item("Ata").querySelector("[data-slot=tree-item-row]")).toHaveAttribute("data-cut", "true");
    tecla(item("Contratos"), "v");
    expect(onMove).toHaveBeenCalledWith({ id: "ata", targetId: "contratos", position: "inside" });
  });

  it("Ctrl+V num item: move para depois dele", () => {
    const onMove = vi.fn();
    render(<Arvore onMove={onMove} />);
    tecla(item("Ata"), "x");
    tecla(item("Acesso"), "v");
    expect(onMove).toHaveBeenCalledWith({ id: "ata", targetId: "acesso", position: "after" });
  });

  it("não move uma pasta para dentro dela mesma nem de um descendente", () => {
    const onMove = vi.fn();
    render(<Arvore onMove={onMove} />);
    tecla(item("Manual"), "x");
    tecla(item("Manual"), "v");
    tecla(item("Subpasta"), "v");
    expect(onMove).not.toHaveBeenCalled();
    expect(screen.getByText(/Não é possível mover Manual/)).toBeInTheDocument();
  });

  it("canDrop recusa o destino", () => {
    const onMove = vi.fn();
    render(<Arvore onMove={onMove} canDrop={(m) => m.targetId !== "contratos"} />);
    tecla(item("Ata"), "x");
    tecla(item("Contratos"), "v");
    expect(onMove).not.toHaveBeenCalled();
  });

  it("Esc cancela", () => {
    const onMove = vi.fn();
    render(<Arvore onMove={onMove} />);
    tecla(item("Ata"), "x");
    fireEvent.keyDown(item("Ata"), { key: "Escape" });
    tecla(item("Contratos"), "v");
    expect(onMove).not.toHaveBeenCalled();
    expect(screen.getByText("Movimento cancelado.")).toBeInTheDocument();
  });

  it("draggable={false}: o item não é recortado", () => {
    const onMove = vi.fn();
    render(<Arvore onMove={onMove} semMover />);
    tecla(item("Ata"), "x");
    tecla(item("Contratos"), "v");
    expect(onMove).not.toHaveBeenCalled();
  });

  it("sem onMove, Ctrl+X não faz nada e não há zona da raiz", () => {
    render(<Arvore />);
    tecla(item("Ata"), "x");
    expect(item("Ata").querySelector("[data-slot=tree-item-row]")).not.toHaveAttribute("data-cut");
    expect(document.querySelector("[data-slot=tree-announcer]")).toBeNull();
  });
});

describe("positionFor", () => {
  const rect = { top: 0, height: 32 };
  it("pasta: perto de cima, antes; no meio, dentro; perto de baixo, depois", () => {
    expect(positionFor(4, rect, true)).toBe("before");
    expect(positionFor(16, rect, true)).toBe("inside");
    expect(positionFor(30, rect, true)).toBe("after");
  });
  it("item: metade de cima, antes; de baixo, depois", () => {
    expect(positionFor(10, rect, false)).toBe("before");
    expect(positionFor(20, rect, false)).toBe("after");
  });
});
