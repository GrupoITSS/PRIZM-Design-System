import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Menubar } from "./menubar";

describe("Menubar (PRIZM / Radix)", () => {
  it("renderiza menus e itens via API de props", () => {
    const onSelect = vi.fn();

    render(
      <Menubar
        menus={[
          {
            label: "File",
            items: [{ label: "New Tab", shortcut: "⌘T", onSelect }],
          },
        ]}
      />,
    );

    // Trigger do menu (API simplificada por props)
    expect(screen.getByText("File")).toBeInTheDocument();
  });

  it("segue o DropdownMenu: destrutivo por data-variant e atalho fora do nome", () => {
    render(
      <Menubar
        menus={[
          {
            label: "Arquivo",
            items: [
              { label: "Novo", shortcut: "⌘N" },
              { label: "Excluir", variant: "destructive" },
            ],
          },
        ]}
      />,
    );

    const gatilho = screen.getByRole("menuitem", { name: "Arquivo" });
    fireEvent.pointerDown(gatilho, { button: 0, pointerType: "mouse", ctrlKey: false });

    const novo = screen.getByRole("menuitem", { name: "Novo" });
    expect(novo).toHaveAttribute("data-variant", "default");
    expect(screen.getByText("⌘N")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveAttribute(
      "data-variant",
      "destructive",
    );
  });
});
