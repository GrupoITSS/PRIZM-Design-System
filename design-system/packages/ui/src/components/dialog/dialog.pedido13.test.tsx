import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Dialog, DialogBody, DialogContent, DialogTitle } from "./dialog";
import { dialogSizes } from "./dialog.styles";

const conteudo = () => document.querySelector("[data-slot=dialog-content]") as HTMLElement;
const overlay = () => document.querySelector("[data-slot=dialog-overlay]") as HTMLElement;

// Pedido 13 do CMS: tela cheia, não modal com overlay, visualizador de imagem e altura.
describe("Dialog · pedido 13", () => {
  it("size fullscreen cobre a tela: sem folga, raio nem borda", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent size="fullscreen" aria-describedby={undefined}>
          <DialogTitle>Pré-visualização</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    const c = conteudo();
    expect(c).toHaveAttribute("data-size", "fullscreen");
    expect(c).toHaveClass("inset-0", "w-full", "h-dvh", "max-h-none", "rounded-none", "border-0");
    expect(c).toHaveClass("translate-x-0", "translate-y-0");
    // O tailwind-merge tira as classes do cartão centralizado que conflitam.
    expect(c).not.toHaveClass("w-[calc(100%-2rem)]", "max-h-[calc(100dvh-2rem)]", "rounded-lg");
    expect(c).not.toHaveClass("left-[50%]", "translate-x-[-50%]");
  });

  it("fullscreen com height fill continua na altura da tela, sem os 32px a menos", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent size="fullscreen" height="fill" aria-describedby={undefined}>
          <DialogTitle>Pré-visualização</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    const c = conteudo();
    expect(c).toHaveClass("h-dvh");
    expect(c).not.toHaveClass("h-[calc(100dvh-2rem)]");
  });

  it("o size full saiu: fullscreen é o único sem limite de largura", () => {
    expect(dialogSizes).not.toContain("full");
    expect(dialogSizes).toContain("fullscreen");
  });

  it("height fill ocupa a tela menos 32px e o corpo rola; auto é o padrão", () => {
    const { rerender } = render(
      <Dialog defaultOpen>
        <DialogContent height="fill" aria-describedby={undefined}>
          <DialogTitle>Documento</DialogTitle>
          <DialogBody>
            <iframe title="documento" />
          </DialogBody>
        </DialogContent>
      </Dialog>,
    );
    expect(conteudo()).toHaveAttribute("data-height", "fill");
    expect(conteudo()).toHaveClass("h-[calc(100dvh-2rem)]");
    rerender(
      <Dialog defaultOpen>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Formulário</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(conteudo()).toHaveAttribute("data-height", "auto");
    expect(conteudo()).not.toHaveClass("h-[calc(100dvh-2rem)]");
  });

  it("height pela API simplificada", () => {
    render(<Dialog defaultOpen title="Busca" height="fill" body={<p>Resultados</p>} />);
    expect(conteudo()).toHaveClass("h-[calc(100dvh-2rem)]");
  });

  it("variant plain tira o cartão e dá fundo próprio ao botão fechar", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent variant="plain" size="4xl" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Imagem</DialogTitle>
          <img alt="Diagrama" src="data:," />
        </DialogContent>
      </Dialog>,
    );
    const c = conteudo();
    expect(c).toHaveAttribute("data-variant", "plain");
    expect(c).toHaveClass("bg-transparent", "border-0", "p-0", "shadow-none");
    expect(c).not.toHaveClass("bg-card", "p-6", "shadow-lg");
    expect(screen.getByRole("button", { name: "Fechar" })).toHaveClass(
      "rounded-full",
      "bg-background",
      "text-foreground",
    );
    expect(overlay()).toBeInTheDocument();
  });

  it("modal={false} tem overlay, que não bloqueia a página", () => {
    render(
      <Dialog defaultOpen modal={false}>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Desenho</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    const o = overlay();
    expect(o).toBeInTheDocument();
    expect(o).toHaveClass("bg-overlay", "pointer-events-none");
    expect(o).toHaveAttribute("aria-hidden", "true");
  });

  it("modal (padrão): o overlay do Radix, sem pointer-events-none", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Formulário</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(overlay()).not.toHaveClass("pointer-events-none");
    expect(document.querySelectorAll("[data-slot=dialog-overlay]")).toHaveLength(1);
  });
});
