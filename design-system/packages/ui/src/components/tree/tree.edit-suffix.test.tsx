import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tree, TreeItem } from "./tree";

// Pedido 17 do CMS: sufixo fixo (a extensão) na linha em edição.
describe("TreeItem · editSuffix", () => {
  it("mostra o texto fixo depois do campo, fora do valor", () => {
    render(
      <Tree aria-label="Arquivos">
        <TreeItem id="a" label="manual" editing editSuffix=".pdf" />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    expect(campo).toHaveValue("manual");
    const sufixo = document.querySelector("[data-slot=tree-item-edit-suffix]") as HTMLElement;
    expect(sufixo).toHaveTextContent(".pdf");
    // Logo depois do campo, na mesma linha.
    expect(campo.nextElementSibling).toBe(sufixo);
  });

  it("é lido junto com o campo (aria-describedby)", () => {
    render(
      <Tree aria-label="Arquivos">
        <TreeItem id="a" label="manual" editing editSuffix=".pdf" />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    expect(campo).toHaveAccessibleDescription(".pdf");
  });

  it("o onRename recebe só o que foi digitado, sem o sufixo", () => {
    const onRename = vi.fn();
    render(
      <Tree aria-label="Arquivos">
        <TreeItem id="a" label="manual" editing editSuffix=".pdf" onRename={onRename} />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    fireEvent.change(campo, { target: { value: "guia" } });
    fireEvent.keyDown(campo, { key: "Enter" });
    expect(onRename).toHaveBeenCalledWith("guia");
  });

  it("não recebe o foco do teclado: é só texto, sem tabindex nem elemento interativo", () => {
    render(
      <Tree aria-label="Arquivos">
        <TreeItem id="a" label="manual" editing editSuffix=".pdf" />
      </Tree>,
    );
    const sufixo = document.querySelector("[data-slot=tree-item-edit-suffix]") as HTMLElement;
    expect(sufixo.tagName).toBe("SPAN");
    expect(sufixo).not.toHaveAttribute("tabindex");
    expect(sufixo.matches("a[href],button,input,select,textarea,[tabindex]")).toBe(false);
    // O foco fica no campo.
    expect(screen.getByRole("textbox", { name: "Nome" })).toHaveFocus();
  });

  it("sem editing, o sufixo não aparece; sem editSuffix, o campo não ganha descrição", () => {
    const { rerender } = render(
      <Tree aria-label="Arquivos">
        <TreeItem id="a" label="manual.pdf" editSuffix=".pdf" />
      </Tree>,
    );
    expect(document.querySelector("[data-slot=tree-item-edit-suffix]")).toBeNull();
    rerender(
      <Tree aria-label="Arquivos">
        <TreeItem id="a" label="manual" editing />
      </Tree>,
    );
    const campo = screen.getByRole("textbox", { name: "Nome" });
    expect(campo).not.toHaveAttribute("aria-describedby");
    expect(document.querySelector("[data-slot=tree-item-edit-suffix]")).toBeNull();
  });
});
