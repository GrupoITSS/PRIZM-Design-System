import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Table } from "./table";
import { TableBody, TableCell, TableRoot, TableRow } from "./table-primitives";
import { tableWrapperBordered } from "./table.styles";

const columns = [{ key: "nome", header: "Nome" }];
const rows = [{ nome: "Ana" }, { nome: "Bia" }];

// Pedido 22 do CMS: tabela com moldura sem o Card em volta.
describe("Table · bordered", () => {
  it("Table por props: a moldura vai no contêiner de rolagem", () => {
    const { container } = render(<Table columns={columns} rows={rows} bordered />);
    const caixa = container.querySelector("[data-slot=table-container]") as HTMLElement;
    expect(caixa).toHaveAttribute("data-bordered");
    for (const c of tableWrapperBordered.split(" ")) expect(caixa).toHaveClass(c);
  });

  it("TableRoot: a moldura vai no contêiner, a className continua na <table>", () => {
    const { container } = render(
      <TableRoot bordered className="min-w-96">
        <TableBody>
          <TableRow>
            <TableCell>Ana</TableCell>
          </TableRow>
        </TableBody>
      </TableRoot>,
    );
    const caixa = container.querySelector("[data-slot=table-container]") as HTMLElement;
    expect(caixa).toHaveClass("rounded-2xl", "border", "border-border", "bg-background");
    expect(container.querySelector("table")).toHaveClass("min-w-96");
  });

  it("sem bordered, nada muda", () => {
    const { container } = render(<Table columns={columns} rows={rows} />);
    const caixa = container.querySelector("[data-slot=table-container]") as HTMLElement;
    expect(caixa).not.toHaveAttribute("data-bordered");
    expect(caixa).not.toHaveClass("rounded-2xl");
  });

  it("a moldura usa os tokens do card do DataTable", () => {
    expect(tableWrapperBordered).toContain("rounded-2xl");
    expect(tableWrapperBordered).toContain("border-border");
    expect(tableWrapperBordered).toContain("bg-background");
    expect(tableWrapperBordered).toContain("[&_tbody>tr:last-child]:border-b-0");
  });
});
