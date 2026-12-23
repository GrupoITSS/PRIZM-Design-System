import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ImageCropper } from "./image-cropper";
import type { ImageCropArea, ImageCropperProps } from "./image-cropper.types";
import { clampCenter, fitCropSize, getCroppedImage, toArea, visibleSize } from "./image-cropper.utils";

const STAGE = { width: 400, height: 256 };
/** Imagem de 800 × 512: cabe inteira no palco, com 400 × 256. */
const NATURAL = { width: 800, height: 512 };

function definir(alvo: object, valores: Record<string, number>) {
  for (const [nome, valor] of Object.entries(valores)) {
    Object.defineProperty(alvo, nome, { configurable: true, get: () => valor });
  }
}

/** Avisa todos os ResizeObserver: o do palco e o do Slider. */
const observadores = new Set<() => void>();
let retangulo: { mockReturnValue: (valor: DOMRect) => unknown };

beforeEach(() => {
  observadores.clear();
  // O jsdom não tem layout: o palco e a imagem ganham tamanho aqui.
  global.ResizeObserver = class {
    private readonly callback: ResizeObserverCallback;
    constructor(callback: ResizeObserverCallback) {
      this.callback = callback;
    }
    observe() {
      const avisar = () => {
        this.callback([], this);
      };
      observadores.add(avisar);
      avisar();
    }
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
  definir(HTMLElement.prototype, {
    clientWidth: STAGE.width,
    clientHeight: STAGE.height,
    offsetWidth: STAGE.width,
    offsetHeight: STAGE.height,
  });
  definir(HTMLImageElement.prototype, {
    naturalWidth: NATURAL.width,
    naturalHeight: NATURAL.height,
  });
  retangulo = vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    ...STAGE,
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: STAGE.width,
    bottom: STAGE.height,
    toJSON: () => ({}),
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

function montar(props: Partial<ImageCropperProps> = {}) {
  const areas: ImageCropArea[] = [];
  const tela = render(
    <ImageCropper image="blob:foto" onAreaChange={(area) => areas.push(area)} {...props} />,
  );
  act(() => {
    fireEvent.load(tela.container.querySelector("img")!);
  });
  return {
    ...tela,
    areas,
    ultima: () => areas[areas.length - 1],
    palco: tela.container.querySelector<HTMLElement>("[data-slot=image-cropper-stage]")!,
  };
}

describe("ImageCropper", () => {
  it("começa com a imagem cobrindo a área de recorte, no centro", () => {
    const { ultima } = montar();
    // Área de 224px sobre 256px de altura: a imagem inteira cabe na altura.
    expect(ultima()).toEqual({ x: 144, y: 0, width: 512, height: 512 });
    expect(screen.getByRole("slider", { name: "Zoom" })).toHaveAttribute("aria-valuenow", "100");
  });

  it("avisa a área também quando a imagem já tem o tamanho exato do recorte", () => {
    definir(HTMLElement.prototype, { offsetWidth: 224, offsetHeight: 224 });
    definir(HTMLImageElement.prototype, { naturalWidth: 224, naturalHeight: 224 });
    expect(montar().ultima()).toEqual({ x: 0, y: 0, width: 224, height: 224 });
  });

  it("segue a proporção pedida", () => {
    const { ultima } = montar({ shape: "rectangle", aspect: 2 });
    expect(ultima().width / ultima().height).toBeCloseTo(2, 1);
  });

  it("a área acompanha a largura do palco, e o recorte escolhido não muda", () => {
    const { container, ultima, areas } = montar({ shape: "rectangle", aspect: 3 });
    const quadro = container.querySelector<HTMLElement>("[data-slot=image-cropper-area]")!;
    expect(quadro.style.width).toBe("368px");
    fireEvent.keyDown(quadro, { key: "ArrowUp" });
    const antes = ultima();
    const total = areas.length;
    definir(HTMLElement.prototype, { clientWidth: 200 });
    act(() => {
      observadores.forEach((avisar) => {
        avisar();
      });
    });
    expect(quadro.style.width).toBe("168px");
    expect(quadro.style.height).toBe("56px");
    expect(ultima()).toEqual(antes);
    expect(areas).toHaveLength(total);
  });

  it("dentro de um elemento com escala, como o Dialog abrindo, o recorte é o mesmo", () => {
    const normal = montar().ultima();
    retangulo.mockReturnValue(
      new DOMRect(10, 6.4, STAGE.width * 0.95, STAGE.height * 0.95),
    );
    expect(montar().ultima()).toEqual(normal);
  });

  it("dois dedos dão zoom, e soltar não conta como clique", () => {
    const { palco, ultima } = montar();
    const dedo = (id: number, x: number) => ({ pointerId: id, clientX: x, clientY: 128, button: 0 });
    fireEvent.pointerDown(palco, dedo(1, 150));
    fireEvent.pointerDown(palco, dedo(2, 250));
    fireEvent.pointerMove(palco, dedo(1, 125));
    fireEvent.pointerMove(palco, dedo(2, 275));
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "150");
    const antes = ultima();
    fireEvent.pointerUp(palco, dedo(1, 125));
    fireEvent.pointerUp(palco, dedo(2, 275));
    expect(ultima()).toEqual(antes);
  });

  it("os botões mudam o zoom e respeitam os limites", () => {
    const { ultima } = montar({ maxZoom: 1.3 });
    const slider = screen.getByRole("slider", { name: "Zoom" });
    fireEvent.click(screen.getByRole("button", { name: "Diminuir zoom" }));
    expect(slider).toHaveAttribute("aria-valuenow", "100");
    fireEvent.click(screen.getByRole("button", { name: "Aumentar zoom" }));
    expect(slider).toHaveAttribute("aria-valuenow", "120");
    expect(ultima().width).toBeLessThan(512);
    fireEvent.click(screen.getByRole("button", { name: "Aumentar zoom" }));
    expect(slider).toHaveAttribute("aria-valuenow", "130");
  });

  it("as setas movem a imagem", () => {
    const { ultima } = montar();
    const antes = ultima().x;
    fireEvent.keyDown(screen.getByRole("application"), { key: "ArrowRight" });
    expect(ultima().x).toBeLessThan(antes);
  });

  it("clicar leva o ponto para o centro, sem passar da borda; arrastar não conta como clique", () => {
    const { palco, ultima } = montar();
    const inicio = ultima().x;
    fireEvent.pointerDown(palco, { clientX: 230, clientY: 128, button: 0, isPrimary: true });
    fireEvent.pointerMove(palco, { clientX: 260, clientY: 128, button: 0, isPrimary: true });
    fireEvent.pointerUp(palco, { clientX: 260, clientY: 128, button: 0, isPrimary: true });
    const arrastada = ultima().x;
    expect(arrastada).toBeLessThan(inicio);
    fireEvent.pointerDown(palco, { clientX: 230, clientY: 128, button: 0, isPrimary: true });
    fireEvent.pointerUp(palco, { clientX: 231, clientY: 128, button: 0, isPrimary: true });
    expect(ultima().x).toBeGreaterThan(arrastada);
    fireEvent.pointerDown(palco, { clientX: 399, clientY: 128, button: 0, isPrimary: true });
    fireEvent.pointerUp(palco, { clientX: 399, clientY: 128, button: 0, isPrimary: true });
    expect(ultima().x).toBe(NATURAL.width - 512);
  });

  it("disabled tira a área do Tab e bloqueia o clique e o zoom", () => {
    const { palco, areas } = montar({ disabled: true });
    const total = areas.length;
    expect(screen.getByRole("application")).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("button", { name: "Aumentar zoom" })).toBeDisabled();
    fireEvent.pointerDown(palco, { clientX: 300, clientY: 128, button: 0, isPrimary: true });
    fireEvent.pointerUp(palco, { clientX: 300, clientY: 128, button: 0, isPrimary: true });
    expect(areas).toHaveLength(total);
  });

  it("a área tem nome e instruções, e os textos podem ser trocados", () => {
    montar({ labels: { area: "Crop area", instructions: "Use the arrows." } });
    const area = screen.getByRole("application", { name: "Crop area" });
    expect(area).toHaveAccessibleDescription("Use the arrows.");
    expect(screen.getByRole("button", { name: "Aumentar zoom" })).toBeInTheDocument();
  });

  it("uma imagem nova volta para o zoom inicial", () => {
    const { rerender } = montar();
    fireEvent.click(screen.getByRole("button", { name: "Aumentar zoom" }));
    rerender(<ImageCropper image="blob:outra" />);
    expect(screen.getByRole("slider", { name: "Zoom" })).toHaveAttribute("aria-valuenow", "100");
  });

  it("avisa quando a imagem não carrega", () => {
    const falhou = vi.fn();
    const { container } = render(<ImageCropper image="blob:ruim" onImageError={falhou} />);
    fireEvent.error(container.querySelector("img")!);
    expect(falhou).toHaveBeenCalledTimes(1);
  });
});

describe("contas do recorte", () => {
  it("fitCropSize cabe no palco, com a margem", () => {
    expect(fitCropSize(STAGE, 1, 16)).toEqual({ width: 224, height: 224 });
    expect(fitCropSize(STAGE, 4, 16)).toEqual({ width: 368, height: 92 });
  });

  it("visibleSize pega a maior parte da imagem na proporção, e diminui com o zoom", () => {
    expect(visibleSize({ width: 800, height: 500 }, 1, 100)).toEqual({ width: 500, height: 500 });
    expect(visibleSize({ width: 800, height: 500 }, 4, 200)).toEqual({ width: 400, height: 100 });
  });

  it("clampCenter não deixa vazio dentro da área", () => {
    const imagem = { width: 800, height: 500 };
    const parte = { width: 500, height: 500 };
    expect(clampCenter({ x: 9999, y: -9999 }, imagem, parte)).toEqual({ x: 550, y: 250 });
  });

  it("toArea arredonda sem passar da imagem", () => {
    const area = toArea({ x: 50.5, y: 50.5 }, { width: 101, height: 101 }, { width: 101, height: 101 });
    expect(area).toEqual({ x: 0, y: 0, width: 101, height: 101 });
  });
});

describe("getCroppedImage", () => {
  const area = { x: 10, y: 20, width: 400, height: 200 };
  const contexto = { drawImage: vi.fn(), fillRect: vi.fn(), fillStyle: "", imageSmoothingQuality: "" };
  const criados: HTMLCanvasElement[] = [];
  const tamanho = () => {
    const canvas = criados[criados.length - 1];
    return [canvas.width, canvas.height];
  };

  beforeEach(() => {
    contexto.drawImage.mockClear();
    contexto.fillRect.mockClear();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (
      this: HTMLCanvasElement,
    ) {
      criados.push(this);
      return contexto as unknown as null;
    });
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((pronto, tipo) => {
      pronto(new Blob(["x"], { type: tipo }));
    });
    vi.spyOn(HTMLImageElement.prototype, "src", "set").mockImplementation(function (
      this: HTMLImageElement,
      src: string,
    ) {
      queueMicrotask(() => {
        if (src.includes("ruim")) this.onerror?.("erro");
        else this.onload?.(new Event("load"));
      });
    });
  });

  it("sem opções, gera PNG no tamanho da área", async () => {
    const blob = await getCroppedImage("blob:foto", area);
    expect(blob.type).toBe("image/png");
    expect(tamanho()).toEqual([400, 200]);
    expect(contexto.fillRect).not.toHaveBeenCalled();
    expect(contexto.drawImage.mock.calls[0].slice(1)).toEqual([10, 20, 400, 200, 0, 0, 400, 200]);
  });

  it("com width, a altura segue a proporção; JPEG ganha fundo branco", async () => {
    const blob = await getCroppedImage("blob:foto", area, { width: 180, type: "image/jpeg" });
    expect(blob.type).toBe("image/jpeg");
    expect(tamanho()).toEqual([180, 90]);
    expect(contexto.fillStyle).toBe("white");
    expect(contexto.fillRect).toHaveBeenCalledWith(0, 0, 180, 90);
  });

  it("imagem de outro endereço: baixa de novo quando o navegador recusa a cópia sem CORS", async () => {
    URL.createObjectURL = vi.fn(() => "blob:nova");
    const liberar = vi.fn();
    URL.revokeObjectURL = liberar;
    const baixar = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("x"));
    const blob = await getCroppedImage("https://cdn.exemplo.com/ruim.png", area);
    expect(blob.type).toBe("image/png");
    expect(baixar).toHaveBeenCalledWith(
      "https://cdn.exemplo.com/ruim.png",
      expect.objectContaining({ mode: "cors", cache: "reload" }),
    );
    expect(liberar).toHaveBeenCalledWith("blob:nova");
  });

  it("imagem de outro endereço sem CORS: o erro diz o que fazer", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(getCroppedImage("https://cdn.exemplo.com/ruim.png", area)).rejects.toThrow("CORS");
  });

  it.each([
    ["/foto.png", "anonymous"],
    ["https://cdn.exemplo.com/foto.png", "anonymous"],
    ["blob:foto", null],
    ["data:image/png;base64,AA", null],
  ])("%s é carregada com crossOrigin %s", async (src, esperado) => {
    await getCroppedImage(src, area);
    const imagem = contexto.drawImage.mock.calls[0][0] as HTMLImageElement;
    expect(imagem.crossOrigin).toBe(esperado);
  });

  it("rejeita quando a imagem não carrega", async () => {
    await expect(getCroppedImage("blob:ruim", area)).rejects.toThrow("não foi possível carregar");
  });
});
