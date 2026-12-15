import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../dialog";
import { Combobox } from "./combobox";

const items = ["Next.js", "SvelteKit", "Nuxt.js"];

function NoDialog() {
  const [aberto, setAberto] = useState(true);
  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogContent>
        <DialogTitle>Escolha</DialogTitle>
        <DialogDescription>Framework</DialogDescription>
        <Combobox items={items} />
      </DialogContent>
    </Dialog>
  );
}

/**
 * pointer-events efetivo, subindo a árvore até o primeiro valor explícito. O Radix põe
 * `pointer-events: none` inline no body; o jsdom não aplica Tailwind, então a classe
 * `pointer-events-auto` conta como o valor dela.
 */
function pointerEvents(el: Element | null): string {
  while (el) {
    const html = el as HTMLElement;
    if (html.classList?.contains("pointer-events-auto")) return "auto";
    const v = html.style?.pointerEvents;
    if (v) return v;
    el = el.parentElement;
  }
  return "auto";
}

describe("Combobox dentro do Dialog", () => {
  it("a lista aberta recebe clique e não fecha o Dialog", async () => {
    render(<NoDialog />);
    const input = screen.getByRole("combobox");
    act(() => {
      fireEvent.click(input);
      fireEvent.keyDown(input, { key: "ArrowDown" });
    });
    const opcao = await screen.findByRole("option", { name: "SvelteKit" });

    // 1. o popup precisa receber o ponteiro (o Radix desliga o body com pointer-events: none)
    expect(pointerEvents(opcao)).toBe("auto");

    // 2. tocar no popup não pode contar como "clique fora" do Dialog
    act(() => {
      fireEvent.pointerDown(opcao);
    });
    expect(screen.queryByRole("dialog")).toBeInTheDocument();
  });
});
