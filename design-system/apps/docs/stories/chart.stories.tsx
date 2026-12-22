import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";

import {
  Chart,
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
  type ChartConfig,
} from "@grupoitss/prizm-ui/chart";

const FIGMA_COMPONENT = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=449-6176";
const FIGMA_DOC = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29377-11268";
const CMS_ARTICLE =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=79362c57-3180-4635-a126-664cc1b49914&version=v1";

const meta: Meta<typeof Chart> = {
  title: "Primários/Chart",
  component: Chart,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          `[Componente no Figma](${FIGMA_COMPONENT}) · [Documentação no Figma](${FIGMA_DOC}) · [Artigo no CMS](${CMS_ARTICLE})\n\n` +
          "API preferencial **por props** (sem subcomponentes). Base: [shadcn/ui](https://ui.shadcn.com) + Radix, com tokens PRIZM.\n\n" +
          "Charts do design system PRIZM, baseados em Recharts. " +
          '**Uso recomendado:** API por props com `<Chart config={} data={} type="bar" xKey="month" series={["desktop", "mobile"]} />`. ' +
          "Para customização avançada use `ChartContainer` + Recharts + `ChartTooltipContent` / `ChartLegendContent`.\n\n" +
          '**Documentação:** <a href="https://ui.shadcn.com/docs/components/chart" target="_blank" rel="noopener noreferrer">Chart — shadcn/ui</a>',
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Chart>;

// Dados e config do doc "Your First Chart" (Untitled-1.md)
const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig: ChartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--prizm-color-chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--prizm-color-chart-2)",
  },
};

/** Primeiro chart do doc: bar com grid, eixo, tooltip e legenda — só props. */
export const YourFirstChart: Story = {
  args: {
    ariaLabel: "Visitantes por mês, desktop e mobile",
    config: chartConfig,
    data: chartData,
    type: "bar",
    xKey: "month",
    series: ["desktop", "mobile"],
    showTooltip: true,
    showLegend: true,
    showGrid: true,
    height: 320,
    xAxisTickFormatter: (value) => value.slice(0, 3),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-xl">
      <Chart {...args} />
    </div>
  ),
};

/** Bar chart por props. */
export const BarChartProps: Story = {
  ...YourFirstChart,
  args: {
    ...YourFirstChart.args,
    type: "bar",
  },
};

/** Line chart por props. */
export const LineChartProps: Story = {
  args: {
    ariaLabel: "Visitantes por mês, desktop e mobile",
    config: chartConfig,
    data: chartData,
    type: "line",
    xKey: "month",
    series: ["desktop", "mobile"],
    showTooltip: true,
    showLegend: true,
    showGrid: true,
    height: 320,
    xAxisTickFormatter: (value) => value.slice(0, 3),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-xl">
      <Chart {...args} />
    </div>
  ),
};

/** Area chart por props. */
export const AreaChartProps: Story = {
  args: {
    ariaLabel: "Visitantes por mês, desktop e mobile",
    config: chartConfig,
    data: chartData,
    type: "area",
    xKey: "month",
    series: ["desktop", "mobile"],
    showTooltip: true,
    showLegend: true,
    showGrid: true,
    height: 320,
    xAxisTickFormatter: (value) => value.slice(0, 3),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-xl">
      <Chart {...args} />
    </div>
  ),
};

/** Sem tooltip nem legenda (apenas grid e eixos). */
export const BarNoTooltipNoLegend: Story = {
  args: {
    ariaLabel: "Visitantes por mês, desktop e mobile",
    config: chartConfig,
    data: chartData,
    type: "bar",
    xKey: "month",
    series: ["desktop", "mobile"],
    showTooltip: false,
    showLegend: false,
    showGrid: true,
    height: 280,
    xAxisTickFormatter: (value) => value.slice(0, 3),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-xl">
      <Chart {...args} />
    </div>
  ),
};

/** Tooltip custom: labelKey/nameKey (ex. doc "Custom" — visitors + browser). */
const visitorsConfig: ChartConfig = {
  visitors: {
    label: "Total Visitors",
    color: "var(--prizm-color-chart-1)",
  },
  chrome: {
    label: "Chrome",
    color: "var(--prizm-color-chart-1)",
  },
  safari: {
    label: "Safari",
    color: "var(--prizm-color-chart-2)",
  },
};

const browserData = [
  { browser: "chrome", visitors: 187 },
  { browser: "safari", visitors: 200 },
];

export const TooltipCustomKeys: Story = {
  args: {
    ariaLabel: "Visitantes por navegador",
    config: visitorsConfig,
    data: browserData,
    type: "bar",
    xKey: "browser",
    series: ["visitors"],
    showTooltip: true,
    showLegend: true,
    height: 280,
    tooltipLabelKey: "visitors",
    tooltipNameKey: "browser",
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-md">
      <Chart {...args} />
    </div>
  ),
};

const polarConfig: ChartConfig = {
  chrome: { label: "Chrome", color: "var(--prizm-color-chart-1)" },
  safari: { label: "Safari", color: "var(--prizm-color-chart-2)" },
  firefox: { label: "Firefox", color: "var(--prizm-color-chart-3)" },
  edge: { label: "Edge", color: "var(--prizm-color-chart-4)" },
  other: { label: "Outros", color: "var(--prizm-color-chart-5)" },
};

const polarData = [
  { browser: "chrome", visitors: 275 },
  { browser: "safari", visitors: 200 },
  { browser: "firefox", visitors: 187 },
  { browser: "edge", visitors: 173 },
  { browser: "other", visitors: 90 },
];

const radarData = [
  { month: "Janeiro", desktop: 186, mobile: 80 },
  { month: "Fevereiro", desktop: 305, mobile: 200 },
  { month: "Março", desktop: 237, mobile: 120 },
  { month: "Abril", desktop: 73, mobile: 190 },
  { month: "Maio", desktop: 209, mobile: 130 },
  { month: "Junho", desktop: 214, mobile: 140 },
];

const wrap = (args: React.ComponentProps<typeof Chart>) => (
  <div className="mx-auto w-full max-w-xl rounded-lg border bg-card p-4">
    <Chart {...args} />
  </div>
);

/** Pie: a cor de cada fatia vem do `config`, pela chave de `xKey`. */
export const PieChartProps: Story = {
  args: {
    ariaLabel: "Visitantes por navegador",
    description: "Chrome tem a maior fatia, com 275 visitantes.",
    config: polarConfig,
    data: polarData,
    type: "pie",
    xKey: "browser",
    series: ["visitors"],
    height: 320,
  },
  render: wrap,
};

/** Donut com rótulo central e fatia ativa. */
export const DonutChartProps: Story = {
  args: {
    ...PieChartProps.args,
    donut: true,
    centerLabel: "925",
    activeIndex: 0,
  },
  render: wrap,
};

/** Rótulos com o valor em cada fatia. */
export const PieWithLabels: Story = {
  args: { ...PieChartProps.args, showLabels: true },
  render: wrap,
};

/** Radar com grade circular e pontos. */
export const RadarChartProps: Story = {
  args: {
    ariaLabel: "Visitantes por mês, desktop e mobile",
    config: chartConfig,
    data: radarData,
    type: "radar",
    xKey: "month",
    series: ["desktop", "mobile"],
    gridType: "circle",
    showDots: true,
    height: 320,
  },
  render: wrap,
};

/** Radial: uma barra por item, com o valor no início. */
export const RadialChartProps: Story = {
  args: { ...PieChartProps.args, type: "radial", showLabels: true },
  render: wrap,
};

/** Barras horizontais empilhadas, com o valor. */
export const BarHorizontalStacked: Story = {
  args: { ...YourFirstChart.args, horizontal: true, stacked: true, showLabels: true },
  render: wrap,
};

/** Área com gradiente, empilhada e normalizada a 100%. */
export const AreaGradientExpanded: Story = {
  args: { ...AreaChartProps.args, gradient: true, stackOffset: "expand" },
  render: wrap,
};

/** Linha em degrau, com pontos e valores. */
export const LineStepDots: Story = {
  args: { ...LineChartProps.args, curve: "step", showDots: true, showLabels: true },
  render: wrap,
};

/** Escape hatch: composição com ChartContainer + Recharts (igual ao doc). */
export const Composition: Story = {
  render: () => (
    <div className="mx-auto w-full max-w-xl">
      <ChartContainer config={chartConfig} className="h-[320px] w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value: string) => value.slice(0, 3)}
          />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip content={<ChartTooltipContent />} />
          <Legend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
          <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  ),
};
