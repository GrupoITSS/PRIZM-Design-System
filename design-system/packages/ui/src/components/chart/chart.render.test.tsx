import { render } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { Chart } from "./chart";
import type { ChartConfig, ChartProps } from "./chart.types";

// Recharts de verdade: só o ResponsiveContainer é trocado, porque o jsdom não mede tamanho.
// Os outros testes do Chart simulam o Recharts e não veem se o gráfico é desenhado.
vi.mock("recharts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("recharts")>();
  return {
    ...actual,
    ResponsiveContainer: ({
      children,
    }: {
      children: React.ReactElement<{ width?: number; height?: number }>;
      // eslint-disable-next-line @eslint-react/no-clone-element -- same as the real ResponsiveContainer
    }) => React.cloneElement(children, { width: 480, height: 320 }),
  };
});

const config: ChartConfig = {
  desktop: { label: "Desktop", color: "red" },
  mobile: { label: "Mobile", color: "blue" },
  chrome: { label: "Chrome", color: "red" },
  safari: { label: "Safari", color: "blue" },
};

const months = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Fev", desktop: 305, mobile: 200 },
];

const browsers = [
  { browser: "chrome", visitors: 275 },
  { browser: "safari", visitors: 200 },
];

const draw = (props: Partial<ChartProps>) =>
  render(
    <Chart
      ariaLabel="Gráfico"
      config={config}
      data={months}
      xKey="month"
      series={["desktop", "mobile"]}
      {...props}
    />,
  ).container;

const texts = (root: Element, selector: string) =>
  [...root.querySelectorAll(selector)].map((node) => node.textContent);

describe("Chart com o Recharts real", () => {
  it.each(["bar", "line", "area"] as const)("%s desenha os eixos X e Y", (type) => {
    const root = draw({ type });
    expect(texts(root, ".recharts-xAxis .recharts-cartesian-axis-tick")).toEqual(["Jan", "Fev"]);
    expect(
      root.querySelectorAll(".recharts-yAxis .recharts-cartesian-axis-tick").length,
    ).toBeGreaterThan(1);
  });

  it("horizontal desenha uma barra por valor e as categorias no eixo Y", () => {
    const root = draw({ type: "bar", horizontal: true });
    expect(root.querySelectorAll(".recharts-bar-rectangle")).toHaveLength(4);
    expect(texts(root, ".recharts-yAxis .recharts-cartesian-axis-tick")).toEqual(["Jan", "Fev"]);
  });

  it("area com stackOffset expand mostra o eixo Y em porcentagem", () => {
    const root = draw({ type: "area", stackOffset: "expand" });
    expect(texts(root, ".recharts-yAxis .recharts-cartesian-axis-tick")).toContain("100%");
  });

  it.each(["pie", "radial"] as const)("%s mostra o nome de cada item na legenda", (type) => {
    const root = draw({ type, data: browsers, xKey: "browser", series: ["visitors"] });
    const legend = root.querySelector(".recharts-legend-wrapper");
    expect(legend?.textContent).toContain("Chrome");
    expect(legend?.textContent).toContain("Safari");
  });

  it.each(["bar", "line", "area", "pie", "radar", "radial"] as const)(
    "%s não avisa sobre key repetida",
    (type) => {
      const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
      const polar = type === "pie" || type === "radial";
      draw({ type, ...(polar ? { data: browsers, xKey: "browser", series: ["visitors"] } : {}) });
      expect(error).not.toHaveBeenCalled();
      error.mockRestore();
    },
  );

  it("radial empilhado mostra as séries na legenda", () => {
    const root = draw({ type: "radial", stacked: true, data: months.slice(0, 1) });
    const legend = root.querySelector(".recharts-legend-wrapper");
    expect(legend?.textContent).toContain("Desktop");
    expect(legend?.textContent).toContain("Mobile");
  });
});
