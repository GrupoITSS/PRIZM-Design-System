import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { AlertDialog } from "./alert-dialog";

// Pedido do time do CMS (02/12/2026): onAction assíncrono, actionLoadingText e actionVariant.

function deferred() {
  let resolve!: () => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const abrir = async () => {
  fireEvent.click(screen.getByRole("button", { name: "Excluir" }));
  return screen.findByRole("alertdialog");
};

describe("AlertDialog · onAction assíncrono", () => {
  it("síncrono: fecha ao clicar na ação, como antes", async () => {
    const onAction = vi.fn();
    render(<AlertDialog trigger={<Button>Excluir</Button>} title="Excluir?" onAction={onAction} />);
    await abrir();
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("Promise: loading com actionLoadingText, Cancelar bloqueado e fecha ao resolver", async () => {
    const d = deferred();
    const onAction = vi.fn(() => d.promise);
    render(
      <AlertDialog
        trigger={<Button>Excluir</Button>}
        title="Excluir?"
        actionText="Excluir projeto"
        actionLoadingText="Excluindo…"
        onAction={onAction}
      />,
    );
    const dlg = await abrir();
    fireEvent.click(screen.getByRole("button", { name: "Excluir projeto" }));

    const acao = await screen.findByRole("button", { name: "Excluindo…" });
    expect(acao).toHaveAttribute("aria-busy", "true");
    expect(acao).toHaveAttribute("aria-disabled", "true");
    expect(dlg).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();

    // clique repetido não chama de novo
    fireEvent.click(acao);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();

    await act(async () => {
      d.resolve();
      await d.promise;
    });
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("Esc não fecha enquanto a ação roda, nem chama onCancel", async () => {
    const d = deferred();
    const onCancel = vi.fn();
    render(
      <AlertDialog
        trigger={<Button>Excluir</Button>}
        title="Excluir?"
        onAction={() => d.promise}
        onCancel={onCancel}
      />,
    );
    const dlg = await abrir();
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    fireEvent.keyDown(dlg, { key: "Escape" });
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(onCancel).not.toHaveBeenCalled();
    await act(async () => {
      d.resolve();
      await d.promise;
    });
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("rejeição: o modal fica aberto, sai do loading e permite tentar de novo", async () => {
    const onAction = vi
      .fn<() => Promise<void>>()
      .mockRejectedValueOnce(new Error("falhou"))
      .mockResolvedValueOnce(undefined);
    render(
      <AlertDialog
        trigger={<Button>Excluir</Button>}
        title="Excluir?"
        actionText="Excluir projeto"
        actionLoadingText="Excluindo…"
        onAction={onAction}
      />,
    );
    await abrir();
    fireEvent.click(screen.getByRole("button", { name: "Excluir projeto" }));
    const acao = await screen.findByRole("button", { name: "Excluir projeto" });
    expect(acao).not.toHaveAttribute("aria-busy");
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeEnabled();

    fireEvent.click(acao);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
    expect(onAction).toHaveBeenCalledTimes(2);
  });

  it("controlado: chama onOpenChange(false) ao resolver e respeita o open do pai", async () => {
    const d = deferred();
    const onOpenChange = vi.fn();
    const Comp = () => {
      const [open, setOpen] = React.useState(true);
      return (
        <AlertDialog
          open={open}
          onOpenChange={(v) => {
            onOpenChange(v);
            setOpen(v);
          }}
          title="Excluir?"
          onAction={() => d.promise}
        />
      );
    };
    render(<Comp />);
    fireEvent.click(await screen.findByRole("button", { name: "Continuar" }));
    expect(onOpenChange).not.toHaveBeenCalled();
    await act(async () => {
      d.resolve();
      await d.promise;
    });
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("controlado com open fixo: o pai decide, o modal não fecha sozinho", () => {
    const onOpenChange = vi.fn();
    render(<AlertDialog open onOpenChange={onOpenChange} title="Excluir?" onAction={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("não controlado com defaultOpen: abre e fecha ao resolver", async () => {
    render(<AlertDialog defaultOpen title="Excluir?" onAction={() => Promise.resolve()} />);
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });
});

describe("AlertDialog · actionVariant", () => {
  it("destructive: ação destrutiva e mídia no tom destrutivo; o foco abre em Cancelar", async () => {
    render(
      <AlertDialog
        trigger={<Button>Excluir</Button>}
        title="Excluir?"
        actionText="Excluir projeto"
        actionVariant="destructive"
        icon={<svg data-testid="icone" />}
      />,
    );
    await abrir();
    expect(screen.getByRole("button", { name: "Excluir projeto" })).toHaveAttribute(
      "data-variant",
      "destructive",
    );
    const media = screen.getByTestId("icone").parentElement as HTMLElement;
    expect(media).toHaveAttribute("data-variant", "destructive");
    expect(media).toHaveClass("bg-destructive-weak", "text-destructive");
    expect(media).not.toHaveClass("bg-muted");
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveFocus();
  });

  it("default: ação default e mídia em color/muted", () => {
    render(<AlertDialog defaultOpen title="Excluir?" icon={<svg data-testid="icone" />} />);
    expect(screen.getByRole("button", { name: "Continuar" })).toHaveAttribute(
      "data-variant",
      "default",
    );
    expect(screen.getByTestId("icone").parentElement).toHaveClass("bg-muted", "text-foreground");
  });
});
