import { cn } from "../../lib/cn";
import * as React from "react";
import {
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

/**
 * Subcomponentes primitivos de Table para composição avançada.
 * Use quando precisar de controle total sobre a estrutura (ex.: TanStack Table).
 * Para casos comuns, prefira o componente <Table> com API por props.
 */

const TableRoot = ({
  className,
  bordered = false,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableElement> & {
  /** Moldura em volta da tabela (borda e cantos), no contêiner de rolagem. @default false */
  bordered?: boolean;
  ref?: React.Ref<HTMLTableElement>;
}) => (
  <div
    data-slot="table-container"
    data-bordered={bordered ? "" : undefined}
    className={cn(tableWrapper, bordered && tableWrapperBordered)}
  >
    <table ref={ref} data-slot="table" className={cn(tableBase, className)} {...props} />
  </div>
);
TableRoot.displayName = "TableRoot";

const TableHeader = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement> & {
  ref?: React.Ref<HTMLTableSectionElement>;
}) => <thead ref={ref} data-slot="table-header" className={cn(tableHeader, className)} {...props} />;
TableHeader.displayName = "TableHeader";

const TableBody = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement> & {
  ref?: React.Ref<HTMLTableSectionElement>;
}) => <tbody ref={ref} data-slot="table-body" className={cn(tableBody, className)} {...props} />;
TableBody.displayName = "TableBody";

const TableFooter = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement> & {
  ref?: React.Ref<HTMLTableSectionElement>;
}) => (
  <tfoot ref={ref} data-slot="table-footer" className={cn(tableFooter, className)} {...props} />
);
TableFooter.displayName = "TableFooter";

const TableRow = ({
  className,
  highlighted,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement> & {
  /**
   * Linha destacada (por exemplo, a que acabou de ser criada): fundo `accent` que some depois de
   * 3 segundos. Pede também um aviso para o leitor de tela; `Table` e `DataTable` já fazem isso.
   */
  highlighted?: boolean;
  ref?: React.Ref<HTMLTableRowElement>;
}) => (
  <tr
    ref={ref}
    data-slot="table-row"
    data-highlighted={highlighted ? "true" : undefined}
    className={cn(tableRow, className)}
    {...props}
  />
);
TableRow.displayName = "TableRow";

const TableHead = ({
  className,
  ref,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement> & { ref?: React.Ref<HTMLTableCellElement> }) => (
  <th ref={ref} data-slot="table-head" className={cn(tableHead, className)} {...props} />
);
TableHead.displayName = "TableHead";

const TableCell = ({
  className,
  ref,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement> & { ref?: React.Ref<HTMLTableCellElement> }) => (
  <td ref={ref} data-slot="table-cell" className={cn(tableCell, className)} {...props} />
);
TableCell.displayName = "TableCell";

const TableCaption = ({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement> & {
  ref?: React.Ref<HTMLTableCaptionElement>;
}) => <caption ref={ref} data-slot="table-caption" className={cn(tableCaption, className)} {...props} />;
TableCaption.displayName = "TableCaption";

export {
  TableRoot,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
};
