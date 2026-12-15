import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContextMenu } from "./context-menu";

describe("ContextMenu (PRIZM / shadcn)", () => {
  it("renderiza a área de clique direito quando usando API simplificada", () => {
    render(
      <ContextMenu items={[{ label: "Profile" }]}>
        <div data-testid="trigger-area">Right-click here</div>
      </ContextMenu>,
    );

    const area = screen.getByTestId("trigger-area");
    expect(area).toBeInTheDocument();
    expect(area).toHaveTextContent("Right-click here");
    // Menu deve iniciar fechado (conteúdo não visível no DOM até abrir)
    expect(screen.queryByText("Profile")).not.toBeInTheDocument();
  });

  it("renderiza children em modo composição (sem items)", () => {
    render(
      <ContextMenu>
        <div data-testid="composition-child">Area</div>
      </ContextMenu>,
    );

    expect(screen.getByTestId("composition-child")).toBeInTheDocument();
  });

  it("segue o DropdownMenu: destrutivo por data-variant, descrição ligada e atalho fora do nome", async () => {
    render(
      <ContextMenu
        items={[
          { label: "Copiar", shortcut: "⌘C", description: "Para a área de transferência" },
          { label: "Excluir", variant: "destructive" },
        ]}
      >
        <div data-testid="area">Área</div>
      </ContextMenu>,
    );
    act(() => {
      fireEvent.contextMenu(screen.getByTestId("area"));
    });

    const copiar = await screen.findByRole("menuitem", { name: "Copiar" });
    const descricao = screen.getByText("Para a área de transferência");
    expect(copiar).toHaveAttribute("aria-describedby", descricao.id);
    expect(screen.getByText("⌘C")).toHaveAttribute("aria-hidden", "true");

    const excluir = screen.getByRole("menuitem", { name: "Excluir" });
    expect(excluir).toHaveAttribute("data-variant", "destructive");
    expect(copiar).toHaveAttribute("data-variant", "default");
  });

  it("seção de rádio chama onValueChange uma vez só", async () => {
    const onValueChange = vi.fn();
    render(
      <ContextMenu
        items={[
          {
            type: "radio",
            label: "Ordenar por",
            value: "nome",
            onValueChange,
            options: [
              { value: "nome", label: "Nome" },
              { value: "data", label: "Data" },
            ],
          },
        ]}
      >
        <div data-testid="area">Área</div>
      </ContextMenu>,
    );
    act(() => {
      fireEvent.contextMenu(screen.getByTestId("area"));
    });
    const data = await screen.findByRole("menuitemradio", { name: "Data" });
    act(() => {
      fireEvent.click(data);
    });
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith("data");
  });
});
