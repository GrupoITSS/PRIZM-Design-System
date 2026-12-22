import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "../../lib/cn";
import {
  chartContainerStyles,
  chartLegendContentStyles,
  chartTooltipContentStyles,
} from "./chart.styles";
import type {
  ChartConfig,
  ChartContainerProps,
  ChartLegendContentProps,
  ChartProps,
  ChartTooltipContentProps,
  ChartTooltipPayloadItem,
} from "./chart.types";
import { toText } from "../../lib/to-text";

// Selector of each mode: @grupoitss/prizm-tokens switches mode with data-mode.
const THEMES = { light: "", dark: '[data-mode="dark"]' } as const;

type ChartContextValue = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextValue | null>(null);

function useChart(): ChartContextValue {
  const context = React.use(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

/**
 * ChartContainer — wrapper para gráficos baseados em `recharts`.
 *
 * Responsável por:
 * - Fornecer contexto (`ChartConfig`) para tooltips e legendas.
 * - Aplicar estilos globais coerentes com o PRIZM (tokens de `@grupoitss/prizm-tokens`).
 * - Gerar variáveis CSS (`--color-<key>`) com base no `config`.
 *
 * Uso típico:
 *
 * ```tsx
 * const chartConfig: ChartConfig = {
 *   visitors: {
 *     label: "Visitors",
 *     theme: {
 *       light: "hsl(220 80% 56%)",
 *       dark: "hsl(220 70% 60%)",
 *     },
 *   },
 * };
 *
 * <ChartContainer config={chartConfig}>
 *   <LineChart data={data}>
 *     <Tooltip content={<ChartTooltipContent />} />
 *     <Legend content={<ChartLegendContent />} />
 *   </LineChart>
 * </ChartContainer>
 * ```
 *
 * @see https://ui.shadcn.com/docs/components/chart
 */
const ChartContainer = ({
  id,
  className,
  children,
  config,
  ref,
  ...props
}: ChartContainerProps & { ref?: React.Ref<HTMLDivElement> }) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(chartContainerStyles, className)}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext>
  );
};
ChartContainer.displayName = "ChartContainer";

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, itemConfig]) => itemConfig.theme || itemConfig.color,
  );

  if (!colorConfig.length) {
    return null;
  }

  return (
    <style
      // The CSS is built from the chart config (keys and colors), not user input.
      // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ?? itemConfig.color;

    return color ? `  --color-${key}: ${color};` : null;
  })
  .filter(Boolean)
  .join("\n")}
}
`,
          )
          .join("\n"),
      }}
    />
  );
};

const ChartTooltip = RechartsPrimitive.Tooltip;

const ChartTooltipContent = ({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
  ref,
  ...props
}: ChartTooltipContentProps & { ref?: React.Ref<HTMLDivElement> }) => {
  const { config } = useChart();

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null;
    }

    const [item] = payload;
    const key = `${labelKey || item?.dataKey || item?.name || "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const value =
      !labelKey && typeof label === "string" ? config[label]?.label || label : itemConfig?.label;

    if (labelFormatter) {
      return (
        <div className={cn("font-medium", labelClassName)}>{labelFormatter(value, payload)}</div>
      );
    }

    if (!value) {
      return null;
    }

    return <div className={cn("font-medium", labelClassName)}>{value}</div>;
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

  if (!active || !payload?.length) {
    return null;
  }

  const nestLabel = payload.length === 1 && indicator !== "dot";

  return (
    <div ref={ref} className={cn(chartTooltipContentStyles, className)} {...props}>
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {(payload ?? [])
          .filter((item: ChartTooltipPayloadItem) => item.type !== "none")
          .map((item: ChartTooltipPayloadItem, index: number) => {
            const key = `${nameKey || item.name || item.dataKey || "value"}`;
            const itemConfig = getPayloadConfigFromPayload(config, item, key);
            const indicatorColor = color || item.payload?.fill || item.color;

            return (
              <div
                // eslint-disable-next-line @eslint-react/no-array-index-key -- positional list, items have no stable id
                key={item.dataKey ?? index}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-tooltip-foreground/70",
                  indicator === "dot" && "items-center",
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn(
                            "shrink-0 rounded-xs border-(--color-border) bg-(--color-bg)",
                            {
                              "h-2.5 w-2.5": indicator === "dot",
                              "w-1": indicator === "line",
                              "w-0 border-[1.5px] border-dashed bg-transparent":
                                indicator === "dashed",
                              "my-0.5": nestLabel && indicator === "dashed",
                            },
                          )}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between leading-none",
                        nestLabel ? "items-end" : "items-center",
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-tooltip-foreground/70">
                          {itemConfig?.label || item.name}
                        </span>
                      </div>
                      {item.value !== undefined && (
                        <span className="font-mono font-medium tabular-nums text-tooltip-foreground">
                          {item.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};
ChartTooltipContent.displayName = "ChartTooltipContent";

const ChartLegend = RechartsPrimitive.Legend;

const ChartLegendContent = ({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
  ref,
  ...props
}: ChartLegendContentProps & { ref?: React.Ref<HTMLDivElement> }) => {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      ref={ref}
      className={cn(chartLegendContentStyles, verticalAlign === "top" ? "pb-3" : "pt-3", className)}
      {...props}
    >
      {(payload ?? [])
        .filter((item) => item.type !== "none")
        .map((item) => {
          const key = nameKey || toText(item.dataKey) || "value";
          const itemConfig = getPayloadConfigFromPayload(config, item, key);

          return (
            <div
              key={toText(item.value)}
              className={cn(
                "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground",
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-2 w-2 shrink-0 rounded-xs"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              {itemConfig?.label}
            </div>
          );
        })}
    </div>
  );
};
ChartLegendContent.displayName = "ChartLegendContent";

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }

  const record = payload as Record<string, unknown>;
  const nested = record.payload;
  const payloadPayload =
    typeof nested === "object" && nested !== null ? (nested as Record<string, unknown>) : undefined;

  let configLabelKey: string = key;
  const own = record[key];
  const fromNested = payloadPayload?.[key];

  if (typeof own === "string") {
    configLabelKey = own;
  } else if (typeof fromNested === "string") {
    configLabelKey = fromNested;
  }

  return configLabelKey in config ? config[configLabelKey] : config[key];
}

const defaultHeight = 200;

const seriesColor = (key: string) => `var(--color-${key})`;

/** Radius of the active slice in a pie, in px beyond the normal outer radius. */
const activeSliceGrowth = 8;

/**
 * Chart — API por props. Renderiza um gráfico completo (bar, line, area, pie, radar ou radial)
 * com grid, eixos, tooltip e legenda conforme as props, sem usar subcomponentes.
 *
 * Uso recomendado:
 *
 * ```tsx
 * <Chart
 *   ariaLabel="Visitantes por mês"
 *   config={chartConfig}
 *   data={chartData}
 *   type="bar"
 *   xKey="month"
 *   series={["desktop", "mobile"]}
 * />
 * ```
 *
 * Para customização avançada, use ChartContainer + Recharts + ChartTooltipContent/ChartLegendContent.
 */
const Chart = ({
  config,
  data,
  type = "bar",
  xKey,
  series,
  ariaLabel,
  description,
  showTooltip = true,
  showLegend = true,
  showGrid = true,
  height = defaultHeight,
  className,
  style,
  xAxisTickFormatter,
  accessibilityLayer = true,
  tooltipLabelKey,
  tooltipNameKey,
  legendNameKey,
  stacked = false,
  stackOffset = "none",
  horizontal = false,
  curve = "monotone",
  gradient = false,
  showDots = false,
  dotColors,
  showLabels = false,
  labelFormatter,
  activeIndex,
  donut = false,
  centerLabel,
  gridType = "polygon",
  filled = true,
  ref,
  ...props
}: ChartProps & { ref?: React.Ref<HTMLDivElement> }) => {
  const gradientId = React.useId().replace(/:/g, "");
  const descriptionId = React.useId();
  const heightValue = typeof height === "number" ? `${height}px` : String(height);

  // In a non-stacked radial each item is a row, so its name comes from xKey, not from the series.
  const itemNameKey = type === "radial" && !stacked ? xKey : undefined;

  const tooltip = showTooltip ? (
    <ChartTooltip
      content={
        <ChartTooltipContent
          labelKey={tooltipLabelKey}
          nameKey={tooltipNameKey ?? itemNameKey}
        />
      }
    />
  ) : null;

  const legend = showLegend ? (
    <ChartLegend
      // Recharts lists the rows of a radial in the legend; when stacked, the items are the series.
      payload={
        type === "radial" && stacked
          ? series.map((key) => ({
              value: key,
              dataKey: key,
              type: "square" as const,
              color: seriesColor(key),
            }))
          : undefined
      }
      content={<ChartLegendContent nameKey={legendNameKey ?? itemNameKey} />}
    />
  ) : null;

  const labelList = (position: "top" | "right" | "inside" | "insideStart") => (
    <RechartsPrimitive.LabelList
      position={position}
      className="fill-foreground text-body-xs"
      stroke="none"
      formatter={labelFormatter}
    />
  );

  const isHorizontalBar = type === "bar" && horizontal;

  const cartesianProps = {
    data,
    accessibilityLayer,
    // Room for the values, which sit above the item (or to the right of a horizontal bar).
    margin: {
      top: showLabels && !isHorizontalBar ? 20 : 0,
      left: 12,
      right: showLabels && isHorizontalBar ? 40 : 12,
    },
    ...(isHorizontalBar ? { layout: "vertical" as const } : {}),
  };

  const grid = showGrid ? (
    <RechartsPrimitive.CartesianGrid
      strokeDasharray="3 3"
      vertical={isHorizontalBar}
      horizontal={!isHorizontalBar}
    />
  ) : null;

  // The axes go into the chart as direct children: Recharts 2 finds its parts with react-is 18,
  // which does not see through React 19 fragments, and an axis inside a fragment is not drawn.
  const xAxis = isHorizontalBar ? (
    <RechartsPrimitive.XAxis type="number" hide />
  ) : (
    <RechartsPrimitive.XAxis
      dataKey={xKey}
      tickLine={false}
      tickMargin={10}
      axisLine={false}
      tickFormatter={xAxisTickFormatter}
    />
  );

  const yAxis = isHorizontalBar ? (
    <RechartsPrimitive.YAxis
      dataKey={xKey}
      type="category"
      tickLine={false}
      axisLine={false}
      tickMargin={10}
      tickFormatter={xAxisTickFormatter}
    />
  ) : (
    <RechartsPrimitive.YAxis
      tickLine={false}
      axisLine={false}
      tickFormatter={
        type === "area" && stackOffset === "expand"
          ? (value: number) => `${Math.round(value * 100)}%`
          : undefined
      }
    />
  );

  const renderCartesian = () => {
    const stackId = stacked || stackOffset === "expand" ? "a" : undefined;

    if (type === "bar") {
      return (
        <RechartsPrimitive.BarChart {...cartesianProps}>
          {grid}
          {xAxis}
          {yAxis}
          {tooltip}
          {legend}
          {series.map((key) => (
            <RechartsPrimitive.Bar
              key={key}
              dataKey={key}
              fill={seriesColor(key)}
              radius={4}
              stackId={stackId}
            >
              {activeIndex !== undefined
                ? data.map((row, index) => (
                    <RechartsPrimitive.Cell
                      key={String(row[xKey])}
                      fillOpacity={index === activeIndex ? 0.8 : 1}
                      stroke={index === activeIndex ? seriesColor(key) : undefined}
                      strokeDasharray={index === activeIndex ? "4 4" : undefined}
                      strokeWidth={index === activeIndex ? 2 : 0}
                    />
                  ))
                : null}
              {showLabels ? labelList(horizontal ? "right" : "top") : null}
            </RechartsPrimitive.Bar>
          ))}
        </RechartsPrimitive.BarChart>
      );
    }

    if (type === "line") {
      return (
        <RechartsPrimitive.LineChart {...cartesianProps}>
          {grid}
          {xAxis}
          {yAxis}
          {tooltip}
          {legend}
          {series.map((key) => (
            <RechartsPrimitive.Line
              key={key}
              type={curve}
              dataKey={key}
              stroke={seriesColor(key)}
              strokeWidth={2}
              dot={showDots ? renderDot(key, dotColors) : false}
            >
              {showLabels ? labelList("top") : null}
            </RechartsPrimitive.Line>
          ))}
        </RechartsPrimitive.LineChart>
      );
    }

    return (
      <RechartsPrimitive.AreaChart
        {...cartesianProps}
        stackOffset={stackOffset === "expand" ? "expand" : undefined}
      >
        {grid}
        {xAxis}
        {yAxis}
        {tooltip}
        {legend}
        {gradient ? (
          <defs>
            {series.map((key) => (
              <linearGradient
                key={key}
                id={`${gradientId}-${key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor={seriesColor(key)} stopOpacity={0.8} />
                <stop offset="95%" stopColor={seriesColor(key)} stopOpacity={0.1} />
              </linearGradient>
            ))}
          </defs>
        ) : null}
        {series.map((key) => (
          <RechartsPrimitive.Area
            key={key}
            type={curve}
            dataKey={key}
            stroke={seriesColor(key)}
            fill={gradient ? `url(#${gradientId}-${key})` : seriesColor(key)}
            fillOpacity={gradient ? 1 : 0.2}
            stackId={stackId}
          />
        ))}
      </RechartsPrimitive.AreaChart>
    );
  };

  const renderPolar = () => {
    const [valueKey] = series;
    const rows = data.map((row) => ({
      ...row,
      name: String(row[xKey]),
      fill: seriesColor(String(row[xKey])),
    }));

    if (type === "pie") {
      return (
        <RechartsPrimitive.PieChart accessibilityLayer={accessibilityLayer}>
          {tooltip}
          {legend}
          <RechartsPrimitive.Pie
            data={rows}
            dataKey={valueKey}
            nameKey={xKey}
            innerRadius={donut ? "60%" : 0}
            strokeWidth={1}
            stroke="var(--prizm-color-card)"
            label={
              showLabels
                ? {
                    fill: "var(--prizm-color-foreground)",
                    ...(labelFormatter
                      ? {
                          formatter: (value: number | string) => labelFormatter(value),
                        }
                      : {}),
                  }
                : false
            }
            activeIndex={activeIndex}
            activeShape={(sector: React.ComponentProps<typeof RechartsPrimitive.Sector>) => (
              <RechartsPrimitive.Sector
                {...sector}
                outerRadius={(sector.outerRadius ?? 0) + activeSliceGrowth}
              />
            )}
          >
            {donut && centerLabel !== undefined ? (
              <RechartsPrimitive.Label
                position="center"
                content={({ viewBox }) =>
                  viewBox && "cx" in viewBox && viewBox.cx !== undefined ? (
                    <foreignObject
                      x={viewBox.cx - 48}
                      y={(viewBox.cy ?? 0) - 24}
                      width={96}
                      height={48}
                    >
                      <div className="flex h-full items-center justify-center text-center text-foreground">
                        {centerLabel}
                      </div>
                    </foreignObject>
                  ) : null
                }
              />
            ) : null}
          </RechartsPrimitive.Pie>
        </RechartsPrimitive.PieChart>
      );
    }

    if (type === "radar") {
      return (
        <RechartsPrimitive.RadarChart data={data} accessibilityLayer={accessibilityLayer}>
          {tooltip}
          {legend}
          {gridType === "none" ? null : (
            <RechartsPrimitive.PolarGrid gridType={gridType === "circle" ? "circle" : "polygon"} />
          )}
          <RechartsPrimitive.PolarAngleAxis dataKey={xKey} tickFormatter={xAxisTickFormatter} />
          {series.map((key) => (
            <RechartsPrimitive.Radar
              key={key}
              dataKey={key}
              stroke={seriesColor(key)}
              fill={seriesColor(key)}
              fillOpacity={filled ? 0.6 : 0}
              dot={showDots ? renderDot(key, dotColors) : false}
            />
          ))}
        </RechartsPrimitive.RadarChart>
      );
    }

    // radial
    const radialBars = stacked ? (
      series.map((key) => (
        <RechartsPrimitive.RadialBar
          key={key}
          dataKey={key}
          stackId="a"
          fill={seriesColor(key)}
          background={showGrid}
          cornerRadius={4}
        >
          {showLabels ? labelList("insideStart") : null}
        </RechartsPrimitive.RadialBar>
      ))
    ) : (
      <RechartsPrimitive.RadialBar
        dataKey={valueKey}
        background={showGrid}
        cornerRadius={4}
      >
        {showLabels ? labelList("insideStart") : null}
      </RechartsPrimitive.RadialBar>
    );

    return (
      <RechartsPrimitive.RadialBarChart
        data={stacked ? data : rows}
        innerRadius="30%"
        outerRadius="100%"
        accessibilityLayer={accessibilityLayer}
      >
        {tooltip}
        {legend}
        {radialBars}
      </RechartsPrimitive.RadialBarChart>
    );
  };

  const chart =
    type === "pie" || type === "radar" || type === "radial" ? renderPolar() : renderCartesian();

  return (
    <>
      {description ? (
        <span id={descriptionId} className="sr-only">
          {description}
        </span>
      ) : null}
      <ChartContainer
        ref={ref}
        config={config}
        className={cn("w-full", className)}
        style={{ height: heightValue, ...style }}
        role="group"
        aria-label={ariaLabel}
        aria-describedby={description ? descriptionId : undefined}
        {...props}
      >
        {chart}
      </ChartContainer>
    </>
  );
};
Chart.displayName = "Chart";

// Dot of line and radar charts, with colors by index when `dotColors` is set.
function renderDot(key: string, dotColors?: string[]) {
  return function ChartDot(props: {
    cx?: number;
    cy?: number;
    index?: number;
    key?: React.Key;
  }) {
    const { cx, cy, index = 0 } = props;
    const fill = dotColors?.length ? dotColors[index % dotColors.length] : seriesColor(key);

    return (
      <RechartsPrimitive.Dot
        key={`${key}-${index}`}
        cx={cx}
        cy={cy}
        r={4}
        fill={fill}
        stroke="var(--prizm-color-card)"
        strokeWidth={1}
      />
    );
  };
}

export {
  Chart,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
  useChart,
};
export type { ChartConfig } from "./chart.types";
