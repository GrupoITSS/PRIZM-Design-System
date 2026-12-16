import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "./badge";

describe("Badge (PRIZM / Figma)", () => {
  it("renderiza o conteúdo passado em children", () => {
    render(<Badge variant="default">New</Badge>);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("aplica variant default em color/primary, como no Figma", () => {
    render(<Badge variant="default">Default</Badge>);
    expect(screen.getByText("Default")).toHaveClass(
      "bg-primary",
      "text-primary-foreground",
    );
  });

  it("aplica as variants secondary e destructive", () => {
    const { rerender } = render(<Badge variant="secondary">Secondary</Badge>);
    expect(screen.getByText("Secondary")).toHaveClass(
      "bg-secondary",
      "text-secondary-foreground",
    );

    rerender(<Badge variant="destructive">Destructive</Badge>);
    expect(screen.getByText("Destructive")).toHaveClass(
      "bg-destructive",
      "text-destructive-foreground",
    );
  });

  it("outline usa os mesmos tokens do outline do Button", () => {
    render(<Badge variant="outline">Outline</Badge>);
    expect(screen.getByText("Outline")).toHaveClass(
      "border-input",
      "bg-input-background",
      "text-foreground",
      "shadow-xs",
    );
  });

  it("verified usa o tom info", () => {
    render(<Badge variant="verified">Verified</Badge>);
    expect(screen.getByText("Verified")).toHaveClass(
      "bg-info",
      "text-info-foreground",
    );
  });

  it("success usa bg-success e o texto success-foreground", () => {
    render(<Badge variant="success">Success</Badge>);
    expect(screen.getByText("Success")).toHaveClass(
      "bg-success",
      "text-success-foreground",
    );
  });

  it("warning usa bg-warning e o texto warning-foreground", () => {
    render(<Badge variant="warning">Warning</Badge>);
    expect(screen.getByText("Warning")).toHaveClass(
      "bg-warning",
      "text-warning-foreground",
    );
  });

  it("tamanhos sm (padrão), md e lg, como no Figma", () => {
    const { rerender } = render(<Badge variant="default">Tamanho</Badge>);
    expect(screen.getByText("Tamanho")).toHaveClass("h-5", "gap-1", "text-label-xs");
    rerender(
      <Badge variant="default" size="md">
        Tamanho
      </Badge>,
    );
    expect(screen.getByText("Tamanho")).toHaveClass(
      "h-6",
      "gap-1.5",
      "text-label-xs",
    );
    rerender(
      <Badge variant="default" size="lg">
        Tamanho
      </Badge>,
    );
    expect(screen.getByText("Tamanho")).toHaveClass("h-7", "gap-2", "text-label-sm");
  });

  it("segue o Figma: pill (raio full), label/xs, padding de 8px e 20px de altura", () => {
    render(<Badge variant="default">Figma</Badge>);
    expect(screen.getByText("Figma")).not.toHaveClass("rounded-md");
    expect(screen.getByText("Figma")).toHaveClass(
      "rounded-full",
      "text-label-xs",
      "px-2",
      "py-0.5",
      "h-5",
    );
  });

  it("shape number vira contador redondo de 20px no mínimo", () => {
    render(
      <Badge variant="default" shape="number">
        8
      </Badge>,
    );
    const badge = screen.getByText("8");
    expect(badge).toHaveClass("min-w-5", "rounded-full", "px-1");
    expect(badge).not.toHaveClass("rounded-md");
    expect(badge).not.toHaveClass("px-2");
  });

  it("cores fora do Figma entram por className", () => {
    render(
      <Badge variant="default" className="bg-info-weak text-info-strong">
        Custom
      </Badge>,
    );
    const badge = screen.getByText("Custom");
    expect(badge).toHaveClass("bg-info-weak", "text-info-strong");
    expect(badge).not.toHaveClass("bg-primary");
  });

  it("renderiza startIcon e endIcon com data-icon corretos", () => {
    render(
      <Badge
        variant="default"
        startIcon={<span data-testid="start" />}
        endIcon={<span data-testid="end" />}
      >
        Labeled
      </Badge>,
    );
    const start = screen.getByTestId("start").parentElement;
    const end = screen.getByTestId("end").parentElement;
    expect(start).toHaveAttribute("data-icon", "inline-start");
    expect(end).toHaveAttribute("data-icon", "inline-end");
  });

  it("marca badge como loading com aria-busy e data-loading", () => {
    render(
      <Badge variant="default" loading>
        Loading
      </Badge>,
    );
    const badge = screen.getByText("Loading");
    expect(badge).toHaveAttribute("aria-busy", "true");
    expect(badge).toHaveAttribute("data-loading", "");
  });

  it("é estático: sem classes de hover, foco ou transição", () => {
    for (const variant of [
      "default",
      "secondary",
      "outline",
      "destructive",
      "success",
      "warning",
      "verified",
    ] as const) {
      const { unmount } = render(<Badge variant={variant}>Estático</Badge>);
      const classes = screen.getByText("Estático").className.split(" ");
      expect(
        classes.filter((c) =>
          /^(hover|focus|focus-visible|active):|^transition/.test(c),
        ),
      ).toEqual([]);
      unmount();
    }
  });

  it("não remove o outline sem um anel no lugar (Critério de acessibilidade, 2.4.7)", () => {
    render(<Badge variant="default">Outline</Badge>);
    const classes = screen.getByText("Outline").className.split(" ");
    // Compares within the same prefix: the Badge link removes the outline only under [a&]:,
    // and puts the ring there too.
    for (const c of classes.filter((x) => x.endsWith("outline-none"))) {
      const prefix = c.slice(0, -"outline-none".length);
      expect(
        classes.some((x) => x.startsWith(`${prefix}focus-visible:ring`)),
      ).toBe(true);
    }
  });

  it("dentro de um Button cheio, inverte as cores (fundo na cor do texto do botão)", () => {
    render(
      <Badge variant="default" shape="number">
        8
      </Badge>,
    );
    expect(screen.getByText("8")).toHaveClass(
      "[[data-slot=button][data-variant=default]_&]:bg-primary-foreground",
      "[[data-slot=button][data-variant=default]_&]:text-primary",
      "[[data-slot=button][data-variant=destructive]_&]:bg-destructive-foreground",
      "[[data-slot=button][data-variant=destructive]_&]:text-destructive",
    );
  });

  describe("Badge link (asChild, DS-63)", () => {
    it("renderiza o <a> filho com as classes do badge e o href", () => {
      render(
        <Badge variant="secondary" asChild>
          <a href="/tarefas/42">Tarefa 42</a>
        </Badge>,
      );
      const link = screen.getByRole("link", { name: "Tarefa 42" });
      expect(link.tagName).toBe("A");
      expect(link).toHaveAttribute("href", "/tarefas/42");
      expect(link).toHaveAttribute("data-slot", "badge");
      expect(link).toHaveClass("bg-secondary", "rounded-full");
    });

    it("mantém os ícones de início e fim dentro do link", () => {
      render(
        <Badge
          variant="outline"
          asChild
          startIcon={<svg data-testid="ini" />}
          endIcon={<svg data-testid="fim" />}
        >
          <a href="/x">Abrir</a>
        </Badge>,
      );
      const link = screen.getByRole("link", { name: "Abrir" });
      expect(link).toContainElement(screen.getByTestId("ini"));
      expect(link).toContainElement(screen.getByTestId("fim"));
    });

    it("é focável pelo teclado; o badge comum não é", () => {
      render(
        <>
          <Badge variant="default">Estático</Badge>
          <Badge variant="default" asChild>
            <a href="/x">Link</a>
          </Badge>
        </>,
      );
      screen.getByRole("link", { name: "Link" }).focus();
      expect(screen.getByRole("link", { name: "Link" })).toHaveFocus();
      expect(screen.getByText("Estático").tabIndex).toBe(-1);
    });

    it("sem asChild continua sendo um <div>", () => {
      render(<Badge variant="default">Status</Badge>);
      expect(screen.getByText("Status").tagName).toBe("DIV");
    });
  });

  describe('Badge dot (shape="dot", DS-66)', () => {
    it("renderiza o ponto com o texto só para o leitor de tela", () => {
      render(
        <Badge variant="default" shape="dot">
          Notificação não lida
        </Badge>,
      );
      const text = screen.getByText("Notificação não lida");
      expect(text).toHaveClass("sr-only");
      const dot = text.parentElement!;
      expect(dot).toHaveAttribute("data-shape", "dot");
      expect(dot).toHaveClass(
        "size-2",
        "rounded-full",
        "ring-2",
        "ring-background",
        "bg-primary",
      );
    });

    it("warning usa warning-strong", () => {
      render(
        <Badge variant="warning" shape="dot">
          Em curso
        </Badge>,
      );
      expect(screen.getByText("Em curso").parentElement).toHaveClass(
        "bg-warning-strong",
      );
    });

    it("pulse põe o halo, fora da leitura", () => {
      const { container } = render(
        <Badge variant="success" shape="dot" pulse>
          Atendimento em andamento
        </Badge>,
      );
      const halo = container.querySelector("[data-slot=badge-pulse]");
      expect(halo).toHaveAttribute("aria-hidden", "true");
      expect(halo).toHaveClass("motion-safe:animate-ping");
    });

    it("avisa no console quando falta o texto ou a variante não tem dot", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<Badge variant="secondary" shape="dot" />);
      const msgs = warn.mock.calls.map((c) => String(c[0]));
      expect(msgs.some((m) => m.includes('variant="secondary"'))).toBe(true);
      expect(msgs.some((m) => m.includes("sem texto"))).toBe(true);
      warn.mockRestore();
    });

    it("sem shape dot, pulse não muda nada", () => {
      const { container } = render(
        <Badge variant="default" pulse>
          Status
        </Badge>,
      );
      expect(container.querySelector("[data-slot=badge-pulse]")).toBeNull();
    });
  });
});
