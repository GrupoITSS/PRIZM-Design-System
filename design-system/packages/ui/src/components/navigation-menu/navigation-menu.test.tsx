import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { NavigationMenu } from "./navigation-menu";

describe("NavigationMenu (PRIZM / Radix)", () => {
  it("renderiza itens via API de props", () => {
    render(
      <NavigationMenu
        items={[
          { label: "Home", href: "/" },
          {
            type: "panel",
            label: "Products",
            items: [
              {
                label: "Analytics",
                description: "Dashboards & insights",
                href: "/analytics",
              },
            ],
          },
        ]}
      />,
    );

    // Trigger principal renderizado pela API simplificada
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Products")).toBeInTheDocument();
  });

  it("renderiza picker em lista sem viewport compartilhado", () => {
    render(
      <NavigationMenu
        viewport={false}
        items={[
          {
            type: "panel",
            label: "Todas as organizações",
            layout: "list",
            items: [
              { label: "Org A", onSelect: () => undefined, selected: true },
              { label: "Org B", onSelect: () => undefined },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByText("Todas as organizações")).toBeInTheDocument();
  });
});

describe("NavigationMenu · decisões de 16/12", () => {
  const abrir = (nome: string) => {
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: nome }));
    });
  };

  it("P2: subitens com href viram links, junto com o título", () => {
    render(
      <NavigationMenu
        viewport={false}
        items={[
          {
            type: "panel",
            label: "Soluções",
            items: [
              {
                label: "Por time",
                href: "/solucoes/times",
                children: [
                  { label: "Produto", href: "/solucoes/times/produto" },
                  { label: "Engenharia", href: "/solucoes/times/engenharia" },
                ],
              },
            ],
          },
        ]}
      />,
    );
    abrir("Soluções");
    expect(screen.getByRole("link", { name: "Por time" })).toHaveAttribute("href", "/solucoes/times");
    expect(screen.getByRole("link", { name: "Produto" })).toHaveAttribute(
      "href",
      "/solucoes/times/produto",
    );
    expect(screen.getByRole("link", { name: "Engenharia" })).toBeInTheDocument();
    // nenhum link dentro de outro
    for (const a of screen.getAllByRole("link")) expect(a.querySelector("a")).toBeNull();
  });

  it("P1: selected e onSelect avisam que estão obsoletos", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(
      <NavigationMenu
        viewport={false}
        items={[
          {
            type: "panel",
            label: "Ordenar",
            layout: "list",
            items: [{ label: "Nome", selected: true, onSelect: () => {} }],
          },
        ]}
      />,
    );
    abrir("Ordenar");
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("obsoletos"));
    warn.mockRestore();
  });
});
