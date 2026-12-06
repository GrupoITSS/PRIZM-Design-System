import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "./breadcrumb";
import { breadcrumbButtonStyles, breadcrumbLinkStyles } from "./breadcrumb.styles";

// Pedido 14 do CMS: item de breadcrumb que é uma ação, sem href (focar uma pasta na árvore).
describe("BreadcrumbButton", () => {
  it("na composição: um <button type=button> com o visual do link", () => {
    const onClick = vi.fn();
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbButton onClick={onClick}>Pasta</BreadcrumbButton>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Artigo</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    const botao = screen.getByRole("button", { name: "Pasta" });
    expect(botao).toHaveAttribute("type", "button");
    expect(botao).toHaveAttribute("data-slot", "breadcrumb-button");
    for (const c of breadcrumbLinkStyles.split(" ")) expect(botao).toHaveClass(c);
    fireEvent.click(botao);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("na API por items: onClick sem href vira botão; com href, continua link", () => {
    const focar = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Início", href: "/" },
          { label: "Pasta", onClick: focar },
          { label: "Sem ação" },
          { label: "Artigo" },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    fireEvent.click(screen.getByRole("button", { name: "Pasta" }));
    expect(focar).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "Sem ação" })).not.toBeInTheDocument();
    expect(screen.getByText("Artigo").closest("[aria-current=page]")).not.toBeNull();
  });

  it("o estilo do botão é o do link mais o cursor de clique", () => {
    expect(breadcrumbButtonStyles).toBe(`${breadcrumbLinkStyles} cursor-pointer`);
  });
});
