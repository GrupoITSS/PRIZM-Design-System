import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Dialog } from "../dialog";
import { DropdownMenu } from "../dropdown-menu";
import { Popover } from "./popover";
import { popoverContentBase } from "./popover.styles";

describe("Popover · camadas (z-50)", () => {
  it("o painel usa z-50, a mesma camada do Dialog e do DropdownMenu", () => {
    expect(popoverContentBase.split(" ")).toContain("z-50");
    expect(popoverContentBase).not.toMatch(/z-\[\d+\]/);
  });

  it("abre um menu e um diálogo de dentro de um popover, ambos acima do painel", () => {
    const tela = (aberto: boolean) => (
      <Popover
        open
        trigger={<button type="button">abrir</button>}
        contentProps={{ "aria-label": "Painel" }}
        content={
          <div>
            <DropdownMenu
              open={aberto}
              trigger={<button type="button">mais</button>}
              items={[{ label: "Renomear" }]}
            />
            <Dialog open={aberto} title="Confirmar">
              <p>Corpo do diálogo</p>
            </Dialog>
          </div>
        }
      />
    );
    // O painel abre primeiro; o menu e o diálogo abrem depois, de dentro dele.
    const { rerender } = render(tela(false));
    rerender(tela(true));
    const painel = document.querySelector<HTMLElement>(
      "[data-slot=popover-content]",
    )!;
    const menu = screen.getByRole("menu", { hidden: true });
    const dialogo = document.querySelector<HTMLElement>(
      "[data-slot=dialog-content]",
    )!;
    for (const el of [painel, menu, dialogo])
      expect(el.className).toContain("z-50");
    // Na mesma camada, vale a ordem no DOM: o que abre depois do painel fica por cima.
    const portal = (el: HTMLElement) => {
      let n: HTMLElement = el;
      while (n.parentElement && n.parentElement !== document.body)
        n = n.parentElement;
      return n;
    };
    const depois = (a: HTMLElement, b: HTMLElement) =>
      Boolean(
        portal(a).compareDocumentPosition(portal(b)) &
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    expect(depois(painel, menu)).toBe(true);
    expect(depois(painel, dialogo)).toBe(true);
  });
});
