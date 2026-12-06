import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { Item } from "./item";

// Link de roteador de mentira: marca o elemento e evita a navegação, como o Link do Next.
const navegou = vi.fn();
function RouterLink({
  href,
  onClick,
  ref,
  ...props
}: React.ComponentProps<"a"> & { ref?: React.Ref<HTMLAnchorElement> }) {
  return (
    <a
      ref={ref}
      href={href}
      data-router-link=""
      onClick={(e) => {
        onClick?.(e);
        e.preventDefault();
        navegou(href);
      }}
      {...props}
    />
  );
}

// Pedido 20 do CMS: o Item com href usa o Link do roteador e continua montando media, título e
// descrição pelas props.
describe("Item · linkComponent", () => {
  it("com href, renderiza o componente de link no lugar do <a>", () => {
    const onClick = vi.fn();
    render(
      <Item
        href="/artigos/2"
        linkComponent={RouterLink}
        interactive
        variant="outline"
        title="Próximo artigo"
        description="Instalação"
        media={<span data-testid="seta">›</span>}
        onClick={onClick}
      />,
    );
    const link = screen.getByRole("link", { name: /Próximo artigo/ });
    expect(link).toHaveAttribute("data-router-link");
    expect(link).toHaveAttribute("href", "/artigos/2");
    expect(link).toHaveAttribute("data-slot", "item");
    expect(link).toHaveTextContent("Instalação");
    expect(screen.getByTestId("seta")).toBeInTheDocument();
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(navegou).toHaveBeenCalledWith("/artigos/2");
  });

  it("com separateActions, o corpo é o componente de link e as ações ficam fora", () => {
    render(
      <Item
        href="/artigos/3"
        linkComponent={RouterLink}
        separateActions
        title="Artigo"
        actions={<button type="button">Fixar</button>}
      />,
    );
    const corpo = screen.getByRole("link", { name: /Artigo/ });
    expect(corpo).toHaveAttribute("data-slot", "item-target");
    expect(corpo).toHaveAttribute("data-router-link");
    expect(corpo).not.toContainElement(screen.getByRole("button", { name: "Fixar" }));
  });

  it("sem href, o linkComponent não é usado", () => {
    render(<Item interactive linkComponent={RouterLink} title="Abrir" />);
    const botao = screen.getByRole("button", { name: /Abrir/ });
    expect(botao).not.toHaveAttribute("data-router-link");
  });

  it("target _blank continua com rel noopener no componente de link", () => {
    render(<Item href="https://x.dev" target="_blank" linkComponent={RouterLink} title="Fora" />);
    expect(screen.getByRole("link", { name: /Fora/ })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });
});
