import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import * as React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const hookCalls: Array<{ id: string; storage: unknown }> = [];
const saved = vi.fn();
const groupProps: Array<Record<string, unknown>> = [];

vi.mock("react-resizable-panels", () => {
  const Group = ({
    orientation,
    elementRef,
    defaultLayout,
    onLayoutChanged,
    resizeTargetMinimumSize,
    ...props
  }: React.HTMLAttributes<HTMLDivElement> & {
    resizeTargetMinimumSize?: { coarse: number; fine: number };
    orientation?: "horizontal" | "vertical";
    elementRef?: React.Ref<HTMLDivElement>;
    defaultLayout?: Record<string, number>;
    onLayoutChanged?: (layout: Record<string, number>, meta: unknown) => void;
  }) => {
    groupProps.push({
      defaultLayout,
      onLayoutChanged,
      resizeTargetMinimumSize,
    });
    return (
      <div
        ref={elementRef}
        data-panel-group-direction={orientation}
        {...props}
      />
    );
  };

  const Panel = ({
    defaultSize,
    minSize,
    maxSize,
    collapsedSize,
    collapsible,
    ...props
  }: React.HTMLAttributes<HTMLDivElement> & {
    defaultSize?: string;
    minSize?: string;
    maxSize?: string;
    collapsedSize?: string;
    collapsible?: boolean;
  }) => (
    <div
      data-mock="panel"
      data-default-size={defaultSize}
      data-min-size={minSize}
      data-max-size={maxSize}
      data-collapsed-size={collapsedSize}
      data-collapsible={collapsible ? "true" : undefined}
      {...props}
    />
  );

  const Separator: React.FC<React.HTMLAttributes<HTMLDivElement>> = (props) => (
    <div data-mock="handle" role="separator" {...props} />
  );

  const useDefaultLayout = ({
    id,
    storage,
  }: {
    id: string;
    storage: unknown;
  }) => {
    hookCalls.push({ id, storage });
    return {
      defaultLayout:
        id === "com-layout-salvo" ? { sidebar: 30, main: 70 } : undefined,
      onLayoutChanged: saved,
    };
  };

  return { Group, Panel, Separator, useDefaultLayout };
});

import { ResizableHandle, ResizablePanel, ResizablePanels } from "./resizable";

const dois = [
  { id: "left", content: <div>Left</div> },
  { id: "right", content: <div>Right</div> },
];

describe("ResizablePanels (PRIZM / Resizable)", () => {
  beforeEach(() => {
    hookCalls.length = 0;
    groupProps.length = 0;
    saved.mockClear();
  });

  it("renderiza conteúdo dos painéis via API de `panels` (props based)", () => {
    render(
      <ResizablePanels
        panels={[
          { id: "left", content: <div>Left panel content</div> },
          { id: "right", content: <div>Right panel content</div> },
        ]}
      />,
    );

    expect(screen.getByText("Left panel content")).toBeInTheDocument();
    expect(screen.getByText("Right panel content")).toBeInTheDocument();
  });

  it("aplica direção na raiz do PanelGroup", () => {
    const { container } = render(
      <ResizablePanels
        direction="vertical"
        panels={[
          { id: "top", content: <div>Top</div> },
          { id: "bottom", content: <div>Bottom</div> },
        ]}
      />,
    );

    const root = container.querySelector<HTMLElement>(
      '[data-slot="resizable-panels"]',
    );

    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-panel-group-direction", "vertical");
  });

  it("exibe ou esconde o grip do handle conforme `withHandle`", () => {
    const { container: withGrip } = render(
      <ResizablePanels withHandle panels={dois} />,
    );
    expect(
      withGrip.querySelector('[data-slot="resizable-handle-grip"]'),
    ).not.toBeNull();

    const { container: withoutGrip } = render(
      <ResizablePanels withHandle={false} panels={dois} />,
    );
    expect(
      withoutGrip.querySelector('[data-slot="resizable-handle-grip"]'),
    ).toBeNull();
  });

  it("põe uma alça entre os painéis, e nenhuma depois do último", () => {
    const { container } = render(
      <ResizablePanels
        panels={[
          { id: "a", content: <div>A</div> },
          { id: "b", content: <div>B</div> },
          { id: "c", content: <div>C</div> },
        ]}
      />,
    );

    expect(
      container.querySelectorAll('[data-slot="resizable-handle"]'),
    ).toHaveLength(2);
  });
});

describe("Resizable: tamanhos em porcentagem (pedido 8 do CMS, 03/12/2026)", () => {
  it("número vira porcentagem: a v4 da biblioteca leria 25 como 25px", () => {
    const { container } = render(
      <ResizablePanels
        panels={[
          {
            id: "sidebar",
            content: "S",
            defaultSize: 25,
            minSize: 15,
            maxSize: 50,
          },
          {
            id: "main",
            content: "M",
            defaultSize: 75,
            minSize: 30,
            collapsedSize: 5,
          },
        ]}
      />,
    );

    const [sidebar, main] = container.querySelectorAll<HTMLElement>(
      '[data-mock="panel"]',
    );
    expect(sidebar).toHaveAttribute("data-default-size", "25%");
    expect(sidebar).toHaveAttribute("data-min-size", "15%");
    expect(sidebar).toHaveAttribute("data-max-size", "50%");
    expect(main).toHaveAttribute("data-default-size", "75%");
    expect(main).toHaveAttribute("data-collapsed-size", "5%");
  });

  it("string com unidade passa direto", () => {
    const { container } = render(
      <ResizablePanels
        panels={[
          { id: "a", content: "A", minSize: "240px", maxSize: "30rem" },
          { id: "b", content: "B" },
        ]}
      />,
    );

    const [a, b] = container.querySelectorAll<HTMLElement>(
      '[data-mock="panel"]',
    );
    expect(a).toHaveAttribute("data-min-size", "240px");
    expect(a).toHaveAttribute("data-max-size", "30rem");
    expect(b).not.toHaveAttribute("data-default-size");
  });
});

describe("Resizable: composição por children (pedido 8 do CMS)", () => {
  it("monta painéis e alças dos children, com className e id no painel", () => {
    const { container } = render(
      <ResizablePanels>
        <ResizablePanel id="sidebar" defaultSize={25} className="flex flex-col">
          <div>Pastas</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="main" defaultSize={75}>
          <div>Editor</div>
        </ResizablePanel>
      </ResizablePanels>,
    );

    expect(screen.getByText("Pastas")).toBeInTheDocument();
    expect(screen.getByText("Editor")).toBeInTheDocument();
    const sidebar = container.querySelector<HTMLElement>("#sidebar");
    expect(sidebar).toHaveClass("flex", "flex-col");
    expect(sidebar).toHaveAttribute("data-default-size", "25%");
    expect(
      container.querySelectorAll('[data-slot="resizable-handle"]'),
    ).toHaveLength(1);
  });

  it("a alça herda a direção e o withHandle do grupo, e pode sobrescrever", () => {
    const { container } = render(
      <ResizablePanels direction="vertical" withHandle={false}>
        <ResizablePanel id="a">A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="b">B</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel id="c">C</ResizablePanel>
      </ResizablePanels>,
    );

    const [h1, h2] = container.querySelectorAll<HTMLElement>(
      '[data-slot="resizable-handle"]',
    );
    expect(h1).toHaveAttribute("data-panel-group-direction", "vertical");
    expect(h1.querySelector('[data-slot="resizable-handle-grip"]')).toBeNull();
    expect(
      h2.querySelector('[data-slot="resizable-handle-grip"]'),
    ).not.toBeNull();
  });

  it("a alça repassa aria-label e className", () => {
    render(
      <ResizablePanels>
        <ResizablePanel id="a">A</ResizablePanel>
        <ResizableHandle
          aria-label="Redimensionar a barra lateral"
          className="minha-alca"
        />
        <ResizablePanel id="b">B</ResizablePanel>
      </ResizablePanels>,
    );

    const handle = screen.getByRole("separator", {
      name: "Redimensionar a barra lateral",
    });
    expect(handle).toHaveClass("minha-alca");
  });

  it("a alça tem nome acessível por padrão (WCAG 4.1.2)", () => {
    render(
      <ResizablePanels>
        <ResizablePanel id="a">A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="b">B</ResizablePanel>
      </ResizablePanels>,
    );

    expect(
      screen.getByRole("separator", { name: "Redimensionar painéis" }),
    ).toBeInTheDocument();
  });

  it("avisa quando não há painéis, e quando panels e children vêm juntos", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<ResizablePanels />);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("passe `panels`"),
    );

    warn.mockClear();
    render(
      <ResizablePanels panels={dois}>
        <ResizablePanel id="x">X</ResizablePanel>
      </ResizablePanels>,
    );
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("children são ignorados"),
    );
    expect(screen.queryByText("X")).toBeNull();
    warn.mockRestore();
  });
});

describe("Resizable: tamanho salvo com autoSaveId (pedido 8 do CMS, requisito principal)", () => {
  beforeEach(() => {
    hookCalls.length = 0;
    groupProps.length = 0;
    saved.mockClear();
  });

  it("com autoSaveId, usa a chave e o localStorage por padrão", () => {
    render(<ResizablePanels autoSaveId="kb-resizable-pas" panels={dois} />);

    const call = hookCalls.at(-1);
    expect(call?.id).toBe("kb-resizable-pas");
    expect(call?.storage).toBe(window.localStorage);
  });

  it("storage trocável: aceita sessionStorage ou outro objeto com getItem e setItem", () => {
    render(
      <ResizablePanels
        autoSaveId="kb-resizable-pas"
        storage={window.sessionStorage}
        panels={dois}
      />,
    );

    expect(hookCalls.at(-1)?.storage).toBe(window.sessionStorage);
  });

  it("restaura o layout salvo no grupo e repassa o fim do redimensionamento", () => {
    const onLayoutChanged = vi.fn();
    render(
      <ResizablePanels
        autoSaveId="com-layout-salvo"
        defaultLayout={{ sidebar: 10, main: 90 }}
        onLayoutChanged={onLayoutChanged}
        panels={dois}
      />,
    );

    const group = groupProps.at(-1);
    expect(group?.defaultLayout).toEqual({ sidebar: 30, main: 70 });

    (group?.onLayoutChanged as (l: unknown, m: unknown) => void)(
      { sidebar: 40, main: 60 },
      { x: 1 },
    );
    expect(saved).toHaveBeenCalledWith({ sidebar: 40, main: 60 }, { x: 1 });
    expect(onLayoutChanged).toHaveBeenCalledWith(
      { sidebar: 40, main: 60 },
      { x: 1 },
    );
  });

  it("sem autoSaveId, nada é lido nem salvo, e defaultLayout vale", () => {
    render(
      <ResizablePanels defaultLayout={{ left: 20, right: 80 }} panels={dois} />,
    );

    const group = groupProps.at(-1);
    expect(group?.defaultLayout).toEqual({ left: 20, right: 80 });
    (group?.onLayoutChanged as (l: unknown, m: unknown) => void)(
      { left: 1, right: 99 },
      {},
    );
    expect(saved).not.toHaveBeenCalled();
    expect(hookCalls.at(-1)?.storage).not.toBe(window.localStorage);
  });
});

describe("Resizable: área de arraste da alça (resizeTargetMinimumSize)", () => {
  beforeEach(() => {
    groupProps.length = 0;
  });

  it("repassa o tamanho mínimo da área de arraste ao grupo", () => {
    render(
      <ResizablePanels
        resizeTargetMinimumSize={{ coarse: 24, fine: 12 }}
        panels={dois}
      />,
    );

    expect(groupProps.at(-1)?.resizeTargetMinimumSize).toEqual({
      coarse: 24,
      fine: 12,
    });
  });

  it("sem a prop, usa o padrão do Prizm: 10px no mouse e 24px no toque", () => {
    render(<ResizablePanels panels={dois} />);

    expect(groupProps.at(-1)?.resizeTargetMinimumSize).toEqual({
      coarse: 24,
      fine: 10,
    });
  });
});
