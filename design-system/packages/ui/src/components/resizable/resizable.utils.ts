import type { LayoutStorage } from "react-resizable-panels";
import type { ResizableSize } from "./resizable.types";

/**
 * Na `react-resizable-panels` 4, número solto é PIXEL. No Prizm, número é porcentagem
 * (`defaultSize={25}` é 25%), como no shadcn e como as stories sempre disseram.
 * String passa direto, com a unidade que a pessoa escreveu.
 */
export function toSize(size: ResizableSize | undefined): string | undefined {
  if (size === undefined) return undefined;
  return typeof size === "number" ? `${size}%` : size;
}

/** Armazenamento que não guarda nada: usado quando não há `autoSaveId` ou não há navegador. */
export const noopStorage: LayoutStorage = {
  getItem: () => null,
  setItem: () => {},
};

/**
 * `localStorage`, se existir e estiver disponível. Em SSR ou com o armazenamento bloqueado
 * (modo privado, política do navegador), cai no `noopStorage` e o tamanho só não é lembrado.
 */
export function getLocalStorage(): LayoutStorage {
  try {
    if (typeof window !== "undefined" && window.localStorage)
      return window.localStorage;
  } catch {
    // acesso negado: segue sem salvar
  }
  return noopStorage;
}
