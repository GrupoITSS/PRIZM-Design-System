import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// Mock de `recharts`: guarda as props de Pie e Bar para conferir contra o mapa.
vi.mock("recharts", () => {
  const Noop = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  const ResponsiveContainer = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;
  const Pie = (props: { stroke?: string; strokeWidth?: number; label?: unknown }) => (
    <div
      data-testid="pie"
      data-stroke={props.stroke}
      data-stroke-width={props.strokeWidth}
      data-label={JSON.stringify(props.label ?? false)}
    />
  );
  const Bar = (props: { radius?: number; fill?: string }) => (
    <div data-testid="bar" data-radius={props.radius} data-fill={props.fill} />
  );

  return {
    ResponsiveContainer,
    Tooltip: Noop,
    Legend: Noop,
    CartesianGrid: Noop,
    XAxis: Noop,
    YAxis: Noop,
    BarChart: Noop,
    LineChart: Noop,
    AreaChart: Noop,
    PieChart: Noop,
    RadarChart: Noop,
    RadialBarChart: Noop,
    Bar,
    Line: Noop,
    Area: Noop,
    Pie,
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

import { Chart, ChartContainer, ChartTooltipContent, type ChartConfig } from "./chart";
import { chartContainerStyles, chartTooltipContentStyles } from "./chart.styles";
import map from "./chart.tokens.json";
import type { ChartTooltipContentProps } from "./chart.types";

// Nome de token do Figma → sufixo da classe do Tailwind: "color/tooltip" → "tooltip".
const color = (token: string) => token.replace(/^color\//, "");

const container = chartContainerStyles.split(" ");
const tooltip = chartTooltipContentStyles.split(" ");

const config: ChartConfig = { desktop: { label: "Desktop", color: "#2563eb" } };

describe("Chart × mapa de tokens (chart.tokens.json)", () => {
  it("cobre os 8 sets do Figma", () => {
    expect(Object.keys(map.sets).sort()).toEqual([
      "Area",
      "Bar",
      "Donut",
      "Line",
      "Pie",
      "Radar",
      "Radial",
      "Tooltip Item",
    ]);
  });

  it("séries: de chart-1 a chart-5", () => {
    expect(map.parts.series.background).toEqual([
      "color/chart-1",
      "color/chart-2",
      "color/chart-3",
      "color/chart-4",
      "color/chart-5",
    ]);
  });

  it("grade: stroke-border a 50%", () => {
    expect(map.parts.grid.stroke).toBe("color/border");
    expect(container).toContain(
      `[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-${color(map.parts.grid.stroke)}/50`,
    );
  });

  it("eixo: fill-muted-foreground e texto body/xs", () => {
    expect(container).toContain(
      `[&_.recharts-cartesian-axis-tick_text]:fill-${color(map.parts.axis.text)}`,
    );
    expect(chartContainerStyles).toContain(
      `[&_.recharts-polar-angle-axis-tick_text]:fill-${color(map.parts.axis.text)}`,
    );
    expect(map.parts.axis.textStyle).toBe("body/xs");
    expect(container).toContain("text-body-xs");
  });

  it("tooltip: fundo, texto, borda a 50%, sombra e padding do mapa", () => {
    const t = map.parts.tooltip;
    expect(tooltip).toContain(`bg-${color(t.background)}`);
    expect(tooltip).toContain(`text-${color(t.text)}`);
    expect(tooltip).toContain(`border-${color(t.border)}/50`);
    expect(tooltip).toContain(`shadow-${t.shadow.split("/")[1]}`);
    expect(tooltip).toContain("px-2.5");
    expect(tooltip).toContain("py-1.5");
    expect(tooltip).toContain("text-body-xs");
  });

  it("tooltip: nome a 70% e valor a 100% em tooltip-foreground", () => {
    const payload = [
      { dataKey: "desktop", name: "desktop", value: 10, color: "#2563eb", payload: {}, type: "bar" },
    ];

    render(
      <ChartContainer config={config}>
        <ChartTooltipContent
          active
          payload={payload as ChartTooltipContentProps["payload"]}
          label="desktop"
        />
      </ChartContainer>,
    );

    expect(map.parts.tooltip.nameOpacity).toBe("70%");
    expect(map.parts.tooltip.valueOpacity).toBe("100%");
    expect(screen.getByText("10")).toHaveClass(`text-${color(map.parts.tooltip.text)}`);
    expect(
      screen
        .getAllByText("Desktop")
        .some((el) => el.className.includes(`text-${color(map.parts.tooltip.text)}/70`)),
    ).toBe(true);
  });

  it("foco: anel de 3px em ring no :focus-visible do gráfico", () => {
    expect(map.states.focus.ringWidth).toBe(3);
    expect(container).toContain(
      `[&_.recharts-surface:focus-visible]:outline-[${map.states.focus.ringWidth}px]`,
    );
    expect(container).toContain(
      `[&_.recharts-surface:focus-visible]:outline-${color(map.states.focus.ring)}`,
    );
  });

  it("Pie: traço em color/card e valor em color/foreground", () => {
    render(
      <Chart
        ariaLabel="Navegadores"
        config={{ chrome: { label: "Chrome", color: "#ea580c" } }}
        data={[{ browser: "chrome", visitors: 275 }]}
        type="pie"
        xKey="browser"
        series={["visitors"]}
        showLabels
      />,
    );

    const pie = screen.getByTestId("pie");
    expect(pie.getAttribute("data-stroke")).toBe(`var(--prizm-${map.parts.pie.stroke.replace("/", "-")})`);
    expect(Number(pie.getAttribute("data-stroke-width"))).toBe(1);
    const label = JSON.parse(pie.getAttribute("data-label") as string) as { fill: string };
    expect(label.fill).toBe(`var(--prizm-${map.parts.pie.valueText.replace("/", "-")})`);
  });

  it("série: o preenchimento vem de var(--color-<chave>) do config", () => {
    render(
      <Chart
        ariaLabel="Visitantes"
        config={config}
        data={[{ month: "Janeiro", desktop: 186 }]}
        xKey="month"
        series={["desktop"]}
      />,
    );

    expect(screen.getByTestId("bar").getAttribute("data-fill")).toBe("var(--color-desktop)");
  });

  it("registra as divergências abertas e nenhuma sem status", () => {
    expect(map.divergences.length).toBeGreaterThan(0);
    for (const d of map.divergences) expect(d.status).toBe("aberta");
  });

  it("divergência do raio da barra: o código usa 4px, o Figma liga radius/xs", () => {
    render(
      <Chart
        ariaLabel="Visitantes"
        config={config}
        data={[{ month: "Janeiro", desktop: 186 }]}
        xKey="month"
        series={["desktop"]}
      />,
    );

    expect(map.parts.bar.radius).toBe("radius/xs");
    expect(screen.getByTestId("bar").getAttribute("data-radius")).toBe("4");
    expect(map.divergences.some((d) => d.where.startsWith("Bar · raio"))).toBe(true);
  });

  it("divergência do raio do tooltip: o código usa rounded-lg, o Figma radius/md", () => {
    expect(map.parts.tooltip.radius).toBe("radius/md");
    expect(tooltip).toContain("rounded-lg");
    expect(map.divergences.some((d) => d.where === "Tooltip · raio")).toBe(true);
  });
});
