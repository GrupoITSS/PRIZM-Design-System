// Table com API por props (recomendado para casos simples)
export { Table } from "./table";
export type { SortType } from "./sort-icon";
export {
  tableCellMinHeight,
  tableCellNumeric,
  tableCellText,
  tableCellTruncate,
  tableExpandCell,
  tableExpandHead,
  tableSortButton,
  tableSubRowIndent,
} from "./table.styles";
export type {
  TableCellRender,
  TableColumn,
  TableFooterCell,
  TableFooterRow,
  TableProps,
  TableRowMeta,
  TableSort,
} from "./table.types";
export type { TableHighlightLabel } from "./table-highlight";

// PRIZM cell renderers (Grid-compatible meta API)
export { ContentFormatType, ContentRenderType } from "./table-cell-renderers.types";
export { renderPrizmCell } from "./table-cell-renderers";
export { formatTableText } from "./table-cell-renderers.utils";
export { StatusColumnComponent } from "./status-column/status-column";
export type {
  StatusColumnAppearance,
  StatusColumnComponentProps,
} from "./status-column/status-column";
export { getStatusConfig, normalizeStatus } from "./status-column/status-column.constants";
export type { StatusConfig, StatusVariant } from "./status-column/status-column.constants";
export { GridActionMenu as ActionMenu } from "./table-action-menu";
export type {
  GridAction as ActionMenuItem,
  GridActionMenuProps as ActionMenuProps,
} from "./table-action-menu";
export type {
  ColumnStatus,
  ImageWithText,
  PrizmCellMeta,
  PrizmColumnMeta,
  RenderPopoverConfig,
  RenderPopoverContentArgs,
  RenderPopoverPosition,
  RenderPopoverTrigger,
  StatusSummaryItem,
  StatusSummaryValue,
  Tag,
} from "./table-cell-renderers.types";

// DataTable com TanStack Table (para tabelas avançadas)
export { DataTable, DataTableColumnHeader, DataTableEditableCell } from "./data-table";
export type {
  DataTableClientPagination,
  DataTableColumnHeaderProps,
  DataTableEditableCellProps,
  DataTableEntityName,
  DataTableFilter,
  DataTableProps,
  DataTableSearchFilter,
  DataTableSelectFilter,
  DataTableServerPagination,
  DataTableStatusFilter,
  DataTableStatusFilterValue,
} from "./data-table";

// Primitivos para composição avançada
export {
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRoot,
  TableRow,
} from "./table-primitives";

// Estilos (classes)
export {
  tableBase,
  tableBody,
  tableCaption,
  tableCell,
  tableFooter,
  tableHead,
  tableHeader,
  tableRow,
  tableWrapper,
  tableWrapperBordered,
} from "./table.styles";
