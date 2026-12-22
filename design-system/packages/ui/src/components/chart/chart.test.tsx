import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// Mock de `recharts` para evitar dependência pesada de SVG/layout em testes.
vi.mock("recharts", () => {
  const ResponsiveContainer = ({
    children,
  }: {
    children: React.ReactNode | ((props: unknown) => React.ReactNode);
  }) => (
    <div data-testid="responsive-container">
      {typeof children === "function" ? children({}) : children}
    </div>
  );

  const Tooltip = (props: React.ComponentProps<"div">) => <div data-testid="tooltip" {...props} />;
  const Legend = (props: React.ComponentProps<"div">) => <div data-testid="legend" {...props} />;

  const Noop = ({ children }: { children?: React.ReactNode }) => <>{children}</>;

  return {
    ResponsiveContainer,
    Tooltip,
    Legend,
    CartesianGrid: Noop,
    XAxis: Noop,
    YAxis: Noop,
    BarChart: Noop,
    LineChart: Noop,
    AreaChart: Noop,
    Bar: Noop,
    Line: Noop,
    Area: Noop,
    PieChart: Noop,
    RadarChart: Noop,
    RadialBarChart: Noop,
    Pie: ({ label }: { label?: unknown }) => (
      <div data-testid="pie" data-label={JSON.stringify(label ?? false)} />
    ),
    Radar: Noop,
    RadialBar: Noop,
    PolarGrid: Noop,
    PolarAngleAxis: Noop,
    LabelList: Noop,
    Label: Noop,
    Cell: Noop,
    Sector: Noop,
    Dot: Noop,
  };
});

import {
  Chart,
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart";
import { chartContainerStyles, chartTooltipContentStyles } from "./chart.styles";
import type { ChartTooltipContentProps } from "./chart.types";

describe("Chart (PRIZM / shadcn)", () => {
  const config: ChartConfig = {
    visitors: {
      label: "Visitors",
      color: "hsl(221 83% 53%)",
      icon: undefined,
    },
  };

  it("renderiza o container com atributo data-chart", () => {
    render(
      <ChartContainer config={config}>
        <div />
      </ChartContainer>,
    );

    const root = screen.getByTestId("responsive-container").parentElement as HTMLElement;

    expect(root).toHaveAttribute("data-chart");
  });

  it("gera variáveis CSS de cor no estilo inline", () => {
    render(
      <ChartContainer config={config}>
        <div>Chart content</div>
      </ChartContainer>,
    );

    const styleTags = Array.from(document.querySelectorAll("style"));

    const hasColorVar = styleTags.some((tag) => tag.innerHTML.includes("--color-visitors"));

    expect(hasColorVar).toBe(true);
  });

  it("usa o config para renderizar label no tooltip", () => {
    const payload = [
      {
        dataKey: "visitors",
        name: "visitors",
        value: 100,
        color: "hsl(221 83% 53%)",
        payload: {
          visitors: "visitors",
        },
        type: "line",
      },
    ];

    const { getAllByText } = render(
      <ChartContainer config={config}>
        <ChartTooltipContent
          active
          payload={payload as ChartTooltipContentProps["payload"]}
          label="visitors"
        />
      </ChartContainer>,
    );

    expect(getAllByText("Visitors").length).toBeGreaterThanOrEqual(1);
  });

  it("usa o config para renderizar label na legenda", () => {
    const payload = [
      {
        dataKey: "visitors",
        color: "hsl(221 83% 53%)",
        value: "visitors",
        type: "line",
      },
    ];

    render(
      <ChartContainer config={config}>
        {/* children must be ReactElement, not a function */}
        <ChartLegendContent
          payload={payload as React.ComponentProps<typeof ChartLegendContent>["payload"]}
        />
      </ChartContainer>,
    );

    expect(screen.getByText("Visitors")).toBeInTheDocument();
  });

  it("API por props: renderiza Chart com config, data, type, xKey e series", () => {
    const barConfig: ChartConfig = {
      desktop: { label: "Desktop", color: "#2563eb" },
      mobile: { label: "Mobile", color: "#60a5fa" },
    };
    const barData = [
      { month: "January", desktop: 186, mobile: 80 },
      { month: "February", desktop: 305, mobile: 200 },
    ];

    render(
      <Chart
        ariaLabel="Visitantes por mês"
        config={barConfig}
        data={barData}
        type="bar"
        xKey="month"
        series={["desktop", "mobile"]}
      />,
    );

    const root = document.querySelector("[data-chart]");
    expect(root).toBeInTheDocument();
  });

  describe("acessibilidade e tokens", () => {
    const a11yConfig: ChartConfig = { desktop: { label: "Desktop", color: "#2563eb" } };
    const a11yData = [{ month: "Janeiro", desktop: 186 }];

    it("expõe o nome acessível pelo ariaLabel", () => {
      render(
        <Chart
          ariaLabel="Visitantes por mês"
          config={a11yConfig}
          data={a11yData}
          xKey="month"
          series={["desktop"]}
        />,
      );

      expect(screen.getByRole("group", { name: "Visitantes por mês" })).toBeInTheDocument();
    });

    it("liga a descrição com aria-describedby", () => {
      render(
        <Chart
          ariaLabel="Visitantes por mês"
          description="Desktop cresce de janeiro a junho."
          config={a11yConfig}
          data={a11yData}
          xKey="month"
          series={["desktop"]}
        />,
      );

      const group = screen.getByRole("group", { name: "Visitantes por mês" });
      const describedBy = group.getAttribute("aria-describedby");

      expect(describedBy).toBeTruthy();
      expect(document.getElementById(describedBy as string)).toHaveTextContent(
        "Desktop cresce de janeiro a junho.",
      );
    });

    it("não liga aria-describedby sem description", () => {
      render(
        <Chart
          ariaLabel="Visitantes por mês"
          config={a11yConfig}
          data={a11yData}
          xKey="month"
          series={["desktop"]}
        />,
      );

      expect(screen.getByRole("group")).not.toHaveAttribute("aria-describedby");
    });

    it("mostra o anel de foco no gráfico (2.4.7)", () => {
      expect(chartContainerStyles).toContain("[&_.recharts-surface:focus-visible]:outline-ring");
      // Sem o outline-solid, o outline-none da surface deixa o anel com estilo none.
      expect(chartContainerStyles).toContain("[&_.recharts-surface:focus-visible]:outline-solid");
      expect(chartContainerStyles).toContain("[&_.recharts-surface:focus-visible]:outline-[3px]");
    });

    it("usa os tokens de tooltip no conteúdo do tooltip", () => {
      expect(chartTooltipContentStyles).toContain("bg-tooltip");
      expect(chartTooltipContentStyles).toContain("text-tooltip-foreground");
      expect(chartTooltipContentStyles).not.toContain("bg-background");
    });

    it("usa tooltip-foreground no nome (70%) e no valor do item", () => {
      const payload = [
        { dataKey: "desktop", name: "desktop", value: 10, color: "#2563eb", payload: {}, type: "bar" },
      ];

      render(
        <ChartContainer config={a11yConfig}>
          <ChartTooltipContent
            active
            payload={payload as ChartTooltipContentProps["payload"]}
            label="desktop"
          />
        </ChartContainer>,
      );

      expect(screen.getByText("10")).toHaveClass("text-tooltip-foreground");
      const nameEls = screen.getAllByText("Desktop");
      expect(nameEls.some((el) => el.className.includes("text-tooltip-foreground/70"))).toBe(true);
    });
  });

  describe("tipos novos e props", () => {
    const polarConfig: ChartConfig = {
      chrome: { label: "Chrome", color: "#ea580c" },
      safari: { label: "Safari", color: "#0d9488" },
    };
    const polarData = [
      { browser: "chrome", visitors: 275 },
      { browser: "safari", visitors: 200 },
    ];

    it.each(["pie", "radar", "radial"] as const)("renderiza type=%s", (type) => {
      render(
        <Chart
          ariaLabel="Navegadores"
          config={polarConfig}
          data={polarData}
          type={type}
          xKey="browser"
          series={["visitors"]}
        />,
      );

      expect(document.querySelector("[data-chart]")).toBeInTheDocument();
    });

    it("renderiza donut com centerLabel e activeIndex", () => {
      render(
        <Chart
          ariaLabel="Navegadores"
          config={polarConfig}
          data={polarData}
          type="pie"
          xKey="browser"
          series={["visitors"]}
          donut
          centerLabel="475"
          activeIndex={0}
          showLabels
        />,
      );

      expect(document.querySelector("[data-chart]")).toBeInTheDocument();
    });

    it("Pie: o valor da fatia usa color/foreground, não a cor da série", () => {
      render(
        <Chart
          ariaLabel="Navegadores"
          config={polarConfig}
          data={polarData}
          type="pie"
          xKey="browser"
          series={["visitors"]}
          showLabels
        />,
      );

      const label = JSON.parse(
        screen.getByTestId("pie").getAttribute("data-label") as string,
      ) as { fill: string };
      expect(label.fill).toBe("var(--prizm-color-foreground)");
    });

    it("Pie: sem showLabels não desenha rótulo", () => {
      render(
        <Chart
          ariaLabel="Navegadores"
          config={polarConfig}
          data={polarData}
          type="pie"
          xKey="browser"
          series={["visitors"]}
        />,
      );

      expect(screen.getByTestId("pie").getAttribute("data-label")).toBe("false");
    });

    it.each([
      { type: "bar", extra: { horizontal: true, showLabels: true, activeIndex: 0 } },
      { type: "bar", extra: { stacked: true } },
      { type: "line", extra: { curve: "step", showDots: true, showLabels: true } },
      { type: "area", extra: { gradient: true, stacked: true } },
      { type: "area", extra: { stackOffset: "expand" } },
      { type: "radar", extra: { gridType: "circle", filled: false, showDots: true } },
      { type: "radar", extra: { gridType: "none" } },
      { type: "radial", extra: { stacked: true, showLabels: true } },
    ] as const)("renderiza $type com $extra", ({ type, extra }) => {
      render(
        <Chart
          ariaLabel="Teste"
          config={polarConfig}
          data={polarData}
          type={type}
          xKey="browser"
          series={["visitors"]}
          {...extra}
        />,
      );

      expect(document.querySelector("[data-chart]")).toBeInTheDocument();
    });
  });
});
