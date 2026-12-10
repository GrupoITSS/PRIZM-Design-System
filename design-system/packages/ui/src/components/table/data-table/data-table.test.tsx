import type { ColumnDef } from "@tanstack/react-table";
import "@testing-library/jest-dom/vitest";
import { createEvent, fireEvent } from "@testing-library/react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { MockPayment } from "./data-table.mock";
import { DataTable, DataTableColumnHeader, DataTableEditableCell } from "./index";
import { ContentRenderType } from "../table-cell-renderers.types";

// jsdom não tem AnimationEvent: o evento genérico perde `animationName`, então o definimos à mão.
function endAnimation(el: Element, animationName: string) {
  for (const type of ["animationend", "webkitAnimationEnd"]) {
    const event = createEvent(type, el, { bubbles: true });
    Object.defineProperty(event, "animationName", { value: animationName });
    fireEvent(el, event);
  }
}

const mockData: MockPayment[] = [
  {
    id: "1",
    amount: 100,
    status: "pending",
    email: "test@example.com",
  },
  {
    id: "2",
    amount: 200,
    status: "success",
    email: "user@example.com",
  },
  {
    id: "3",
    amount: 300,
    status: "failed",
    email: "admin@example.com",
  },
];

const basicColumns: ColumnDef<MockPayment>[] = [
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
];

describe("DataTable (PRIZM / TanStack Table)", () => {
  describe("Basic rendering", () => {
    it("renderiza headers das colunas", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.getByRole("columnheader", { name: /status/i })).toBeInTheDocument();
      expect(screen.getByRole("columnheader", { name: /email/i })).toBeInTheDocument();
      expect(screen.getByRole("columnheader", { name: /amount/i })).toBeInTheDocument();
    });

    it("renderiza dados das linhas", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.getByRole("cell", { name: "pending" })).toBeInTheDocument();
      expect(screen.getByRole("cell", { name: "test@example.com" })).toBeInTheDocument();
      expect(screen.getByRole("cell", { name: "100" })).toBeInTheDocument();
    });

    it("mostra emptyMessage quando não há dados", () => {
      const { container } = render(<DataTable columns={basicColumns} data={[]} />);
      expect(screen.getByText("Nenhum resultado.")).toBeInTheDocument();
      expect(container.querySelector('[data-slot="empty-icon"]')).toBeInTheDocument();
    });

    it("mostra emptyMessage customizada", () => {
      render(<DataTable columns={basicColumns} data={[]} emptyMessage="Custom empty message" />);
      expect(screen.getByText(/custom empty message/i)).toBeInTheDocument();
    });

    it("mantém a área da tabela com altura mínima preenchendo o espaço restante", () => {
      const { container } = render(<DataTable columns={basicColumns} data={[mockData[0]]} />);
      const root = container.querySelector('[data-slot="data-table"]');
      const card = container.querySelector('[data-slot="data-table-card"]');
      expect(root).toHaveClass("flex-1", "min-h-0", "h-full");
      expect(card).toHaveClass("flex-1", "min-h-0");
    });

    it("mantém busca e colunas visíveis quando o fallback substitui a tabela", () => {
      const { container } = render(
        <DataTable
          columns={basicColumns}
          data={[]}
          showColumnVisibility
          columnVisibilityLabel="Colunas"
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalRows: 1,
            perPage: 10,
            onPageChange: () => undefined,
          }}
          filters={[
            {
              type: "search",
              placeholder: "Buscar",
              value: "xyz",
              onChange: () => undefined,
            },
          ]}
          emptyMessage="Nenhum item encontrado"
        />,
      );
      expect(screen.getByRole("textbox", { name: /buscar/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /colunas/i })).toBeInTheDocument();
      expect(screen.getByText(/nenhum item encontrado/i)).toBeInTheDocument();
      expect(screen.queryByRole("columnheader", { name: /status/i })).not.toBeInTheDocument();
      expect(container.querySelector('[data-slot="data-table-card"]')).toBeNull();
      expect(container.querySelector('[data-slot="data-table-empty"]')).toBeTruthy();
      expect(screen.queryByText(/mostrando/i)).not.toBeInTheDocument();
    });

    it("renderiza células customizadas via cell function", () => {
      const columnsWithCustomCell: ColumnDef<MockPayment>[] = [
        {
          accessorKey: "amount",
          header: "Amount",
          cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"));
            return <div className="text-right font-medium">${amount}</div>;
          },
        },
      ];

      render(<DataTable columns={columnsWithCustomCell} data={mockData} />);
      expect(screen.getByText("$100")).toBeInTheDocument();
      expect(screen.getByText("$200")).toBeInTheDocument();
    });
  });

  describe("Pagination", () => {
    it("mostra controles de paginação com pagination (mais de uma página)", () => {
      render(<DataTable columns={basicColumns} data={mockData} pagination={{ perPage: 1 }} />);
      expect(screen.getByRole("button", { name: /próxima página/i })).toBeInTheDocument();
      // Na primeira página, Anterior não aparece.
      expect(screen.queryByRole("button", { name: /página anterior/i })).not.toBeInTheDocument();
    });

    it("com uma página só, mostra o total e nenhum controle de trocar de página", () => {
      render(<DataTable columns={basicColumns} data={mockData} pagination={{ perPage: 10 }} />);
      expect(screen.getByRole("status")).toHaveTextContent(`Mostrando ${mockData.length} de ${mockData.length}`);
      expect(screen.queryByRole("button", { name: /próxima página/i })).not.toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /página anterior/i })).not.toBeInTheDocument();
    });

    it("não mostra controles de paginação por padrão", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.queryByRole("button", { name: /página anterior/i })).not.toBeInTheDocument();
    });
  });

  describe("Filtering", () => {
    it("mostra input de filtro com filters de type search", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          filters={[{ type: "search", columnId: "email", placeholder: "Filter emails..." }]}
        />,
      );
      expect(screen.getByPlaceholderText(/filter emails/i)).toBeInTheDocument();
    });

    it("não mostra input de filtro por padrão", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.queryByPlaceholderText(/filter/i)).not.toBeInTheDocument();
    });

    it("mostra selects de filtro quando filters é informado", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          filters={[
            {
              id: "status",
              allLabel: "Todos os status",
              value: "",
              onChange: () => undefined,
              options: [
                { value: "pending", label: "Pending" },
                { value: "success", label: "Success" },
              ],
            },
          ]}
        />,
      );
      expect(screen.getByText("Todos os status")).toBeInTheDocument();
      expect(screen.getByRole("combobox", { name: "Status" })).toBeInTheDocument();
    });
  });

  describe("Column Visibility", () => {
    it("mostra botão de toggle de colunas quando showColumnVisibility=true", () => {
      render(<DataTable columns={basicColumns} data={mockData} showColumnVisibility />);
      expect(screen.getByRole("button", { name: /colunas/i })).toBeInTheDocument();
    });

    it("não mostra botão de toggle por padrão", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.queryByRole("button", { name: /colunas/i })).not.toBeInTheDocument();
    });

    it("esconde colunas definidas em initialColumnVisibility", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          initialColumnVisibility={{ email: false }}
        />,
      );
      expect(screen.queryByRole("columnheader", { name: /email/i })).not.toBeInTheDocument();
      expect(screen.getByRole("columnheader", { name: /status/i })).toBeInTheDocument();
    });
  });

  describe("Toolbar search and status", () => {
    it("coloca a busca compacta à esquerda e as colunas à direita quando não há selects", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          showColumnVisibility
          columnVisibilityLabel="Colunas"
          filters={[
            {
              type: "search",
              placeholder: "Buscar",
              value: "",
              onChange: () => undefined,
            },
          ]}
        />,
      );

      const search = screen.getByRole("textbox", { name: /buscar/i });
      const group = search.closest('[data-slot="input-with-icon"]');
      expect(group).toBeInTheDocument();
      expect(group).toHaveClass("w-[200px]");
      expect(group).not.toHaveClass("flex-1");
      expect(group?.querySelector("svg")).toBeTruthy();
      expect(screen.getByRole("button", { name: /colunas/i })).toBeInTheDocument();
    });

    it("sem selects, a toolbar usa espaço entre busca e colunas", () => {
      const { container } = render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          showColumnVisibility
          columnVisibilityLabel="Colunas"
          filters={[
            {
              type: "search",
              placeholder: "Buscar",
              value: "",
              onChange: () => undefined,
            },
          ]}
        />,
      );

      const search = screen.getByRole("textbox", { name: /buscar/i });
      expect(search.closest('[data-slot="input-with-icon"]')).toHaveClass("w-[200px]");
      const toolbar = container.querySelector('[data-slot="data-table"] > div');
      expect(toolbar).toHaveClass("justify-between");
    });

    it("com select, a busca permanece compacta à direita", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          showColumnVisibility
          columnVisibilityLabel="Colunas"
          filters={[
            {
              id: "status",
              allLabel: "Todos os status",
              value: "",
              onChange: () => undefined,
              options: [{ value: "active", label: "Ativo" }],
            },
            {
              type: "search",
              placeholder: "Buscar",
              value: "",
              onChange: () => undefined,
            },
          ]}
        />,
      );

      const group = screen
        .getByRole("textbox", { name: /buscar/i })
        .closest('[data-slot="input-with-icon"]');
      expect(group).toHaveClass("w-[200px]");
      expect(group).not.toHaveClass("flex-1");
      expect(group?.querySelector("svg")).toBeTruthy();
    });

    it("renderiza o filtro de status como select Ativo/Inativo/Todos", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          filters={[
            {
              type: "status",
              value: "active",
              onChange: () => undefined,
            },
          ]}
        />,
      );

      expect(screen.getByRole("combobox")).toHaveTextContent(/ativos/i);
      expect(screen.getByRole("combobox", { name: "Status" })).toBeInTheDocument();
      expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    });
  });

  describe("Row Selection", () => {
    it("desabilita checkbox quando enableRowSelection recusa a linha", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          enableRowSelection={(row) => row.original.id !== "1"}
          getRowId={(row) => row.id}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox", {
        name: /selecionar linha/i,
      });
      expect(checkboxes[0]).toBeDisabled();
      expect(checkboxes[1]).not.toBeDisabled();
    });

    it("não mostra contagem por padrão", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.queryByText(/selecionada\(s\)/i)).not.toBeInTheDocument();
    });

    it("mantém linhas selecionadas ao trocar os dados da página", () => {
      const page1 = mockData.slice(0, 2);
      const page2 = [mockData[2]];
      const { rerender } = render(
        <DataTable
          columns={basicColumns}
          data={page1}
          enableRowSelection
          getRowId={(row) => row.id}
        />,
      );

      fireEvent.click(screen.getAllByRole("checkbox", { name: /selecionar linha/i })[0]);
      expect(screen.getByText(/1 item selecionado/i)).toBeInTheDocument();

      rerender(
        <DataTable
          columns={basicColumns}
          data={page2}
          enableRowSelection
          getRowId={(row) => row.id}
        />,
      );

      expect(screen.getByText(/1 item selecionado/i)).toBeInTheDocument();
      expect(screen.getByText("admin@example.com")).toBeInTheDocument();
      expect(screen.queryByText("test@example.com")).not.toBeInTheDocument();
    });

    it("acumula a seleção da página atual com a das páginas anteriores", () => {
      const page1 = mockData.slice(0, 2);
      const page2 = [mockData[2]];
      const { rerender } = render(
        <DataTable
          columns={basicColumns}
          data={page1}
          enableRowSelection
          getRowId={(row) => row.id}
        />,
      );

      fireEvent.click(screen.getAllByRole("checkbox", { name: /selecionar linha/i })[0]);

      rerender(
        <DataTable
          columns={basicColumns}
          data={page2}
          enableRowSelection
          getRowId={(row) => row.id}
        />,
      );

      fireEvent.click(screen.getAllByRole("checkbox", { name: /selecionar linha/i })[0]);

      expect(screen.getByText(/2 itens selecionados/i)).toBeInTheDocument();
    });

    it("notifica as linhas das páginas anteriores em onSelectedRowsChange", () => {
      const onSelectedRowsChange = vi.fn();
      const page1 = mockData.slice(0, 2);
      const page2 = [mockData[2]];
      const { rerender } = render(
        <DataTable
          columns={basicColumns}
          data={page1}
          enableRowSelection
          getRowId={(row) => row.id}
          onSelectedRowsChange={onSelectedRowsChange}
        />,
      );

      fireEvent.click(screen.getAllByRole("checkbox", { name: /selecionar linha/i })[0]);
      expect(onSelectedRowsChange).toHaveBeenLastCalledWith([expect.objectContaining({ id: "1" })]);

      rerender(
        <DataTable
          columns={basicColumns}
          data={page2}
          enableRowSelection
          getRowId={(row) => row.id}
          onSelectedRowsChange={onSelectedRowsChange}
        />,
      );

      fireEvent.click(screen.getAllByRole("checkbox", { name: /selecionar linha/i })[0]);
      expect(onSelectedRowsChange).toHaveBeenLastCalledWith([
        expect.objectContaining({ id: "1" }),
        expect.objectContaining({ id: "3" }),
      ]);
    });

    it("não descarta a seleção anterior ao marcar todos da página atual", () => {
      const page1 = mockData.slice(0, 2);
      const page2 = [mockData[2]];
      const { rerender } = render(
        <DataTable
          columns={basicColumns}
          data={page1}
          enableRowSelection
          getRowId={(row) => row.id}
        />,
      );

      fireEvent.click(screen.getAllByRole("checkbox", { name: /selecionar linha/i })[0]);

      rerender(
        <DataTable
          columns={basicColumns}
          data={page2}
          enableRowSelection
          getRowId={(row) => row.id}
        />,
      );

      fireEvent.click(screen.getByRole("checkbox", { name: /selecionar todos/i }));
      expect(screen.getByText(/2 itens selecionados/i)).toBeInTheDocument();

      fireEvent.click(screen.getByRole("checkbox", { name: /selecionar todos/i }));
      expect(screen.getByText(/1 item selecionado/i)).toBeInTheDocument();
    });
  });

  describe("data-state attribute", () => {
    it("aplica data-state='selected' quando linha está selecionada", () => {
      const { container } = render(
        <DataTable columns={basicColumns} data={mockData} enableRowSelection />,
      );
      const rows = container.querySelectorAll("tbody tr");
      expect(rows).toHaveLength(3);
      // Por padrão nenhuma linha tem data-state="selected"
      rows.forEach((row) => {
        expect(row.getAttribute("data-state")).not.toBe("selected");
      });
    });
  });

  describe("PRIZM cell renderers (meta.rows)", () => {
    it("renderiza STATUS via meta.rows.contentRenderType", () => {
      const data = [{ id: "1", status: "PENDING" }];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "status",
          header: "Status",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.STATUS,
              statusLabels: { PENDING: "Aguardando" },
            },
          },
        },
      ];

      render(<DataTable columns={columns} data={data} />);
      expect(screen.getByText("Aguardando")).toBeInTheDocument();
    });

    it("renderiza STATUS Ativo com ícone", () => {
      const data = [{ id: "1", status: "Ativo" }];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "status",
          header: "Status",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.STATUS,
            },
          },
        },
      ];

      const { container } = render(<DataTable columns={columns} data={data} />);
      expect(screen.getByText("Ativo")).toBeInTheDocument();
      expect(container.querySelector("svg")).toBeInTheDocument();
      const statusCell = screen.getByText("Ativo").closest("td");
      expect(statusCell).toHaveClass("overflow-visible");
      expect(statusCell).toHaveClass("text-left");
      expect(statusCell).not.toHaveClass("truncate");
      expect(statusCell).not.toHaveClass("text-center");
    });

    it("trava overflow horizontal quando overflowX=hidden", () => {
      const { container } = render(
        <DataTable columns={basicColumns} data={mockData} overflowX="hidden" />,
      );
      const scroller = container.querySelector('[data-slot="data-table-card"] > div');
      expect(scroller).toHaveClass("overflow-x-hidden");
      expect(scroller).toHaveClass("overflow-y-auto");
      expect(scroller).not.toHaveClass("overflow-x-auto");
    });

    it("alinha header e chips de status à esquerda", () => {
      const data = [
        { id: "1", status: "PROVISIONANDO" },
        { id: "2", status: "Ativo" },
      ];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "status",
          header: "Status",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.STATUS,
            },
          },
        },
      ];

      render(<DataTable columns={columns} data={data} />);
      const header = screen.getByText("Status").closest("th");
      expect(header).toHaveClass("text-left");
      expect(screen.getByText("PROVISIONANDO").closest("td")).toHaveClass("text-left");
      expect(screen.getByText("Ativo").closest("td")).toHaveClass("text-left");
    });

    it("renderiza TEXT_IMAGE + link template via meta.rows", () => {
      const data = [{ id: "1", company: { imageUrl: "https://example.com/a.png", text: "ACME" } }];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "company",
          header: "Company",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.TEXT_IMAGE,
              link: "/organization/:id",
            },
          },
        },
      ];

      render(<DataTable columns={columns} data={data} />);
      const link = screen.getByRole<HTMLAnchorElement>("link", { name: "ACME" });
      expect(link.getAttribute("href")).toBe("/organization/1");
    });

    it("renderiza BADGE e mostra contador +N quando há tags extras", () => {
      const data = [
        {
          id: "1",
          tags: [
            { id: "t1", name: "Tag 1" },
            { id: "t2", name: "Tag 2" },
            { id: "t3", name: "Tag 3" },
          ],
        },
      ];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "tags",
          header: "Tags",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.BADGE,
              badgeMaxVisible: 2,
            },
          },
        },
      ];

      const onRowClick = vi.fn();
      render(<DataTable columns={columns} data={data} onRowClick={onRowClick} />);
      expect(screen.getByText("Tag 1")).toBeInTheDocument();
      expect(screen.getByText("Tag 2")).toBeInTheDocument();
      expect(screen.getByText("+1")).toBeInTheDocument();
      expect(screen.queryByText("Tag 3")).not.toBeInTheDocument();

      // DS-81: o grupo é um botão que abre um Popover com todos os nomes, no clique (antes era
      // HoverCard, que não abria em tela de toque).
      const trigger = screen.getByRole("button", { name: /mostrar todos/i });
      expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
      fireEvent.click(trigger);
      expect(onRowClick).not.toHaveBeenCalled();

      const lista = screen.getByRole("dialog", { name: "3 itens" });
      expect(within(lista).getByText("Tag 3")).toBeInTheDocument();
      fireEvent.click(within(lista).getByText("Tag 3"));
      expect(onRowClick).not.toHaveBeenCalled();
    });

    it("BADGE sem tags escondidas nem nomes cortados não vira botão", () => {
      const data = [{ id: "1", tags: [{ id: "t1", name: "Tag 1" }] }];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "tags",
          header: "Tags",
          meta: { rows: { contentRenderType: ContentRenderType.BADGE } },
        },
      ];
      render(<DataTable columns={columns} data={data} />);
      expect(screen.getByText("Tag 1")).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /mostrar todos/i })).not.toBeInTheDocument();
    });

    it("renderiza STATUS_SUMMARY_WITH_POPOVER (badge com summary)", () => {
      const data = [
        {
          id: "1",
          summary: {
            summary: "2/3",
            statusItems: [
              { type: "doc", status: "processed", value: "a" },
              { type: "doc", status: "error", value: "b" },
              { type: "doc", status: "processed", value: "c" },
            ],
          },
        },
      ];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "summary",
          header: "Summary",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.STATUS_SUMMARY_WITH_POPOVER,
            },
          },
        },
      ];

      render(<DataTable columns={columns} data={data} />);
      expect(screen.getByText("2/3")).toBeInTheDocument();
      const trigger = screen.getByText("2/3").closest("button");
      expect(trigger).toBeTruthy();
      fireEvent.click(trigger!);
      expect(screen.getAllByText("Processed").length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText("Type")).toBeInTheDocument();
    });

    it("renderiza HOVER com trigger click e abre popover", () => {
      const data = [{ id: "1", plans: "2" }];
      const columns: ColumnDef<(typeof data)[number]>[] = [
        {
          accessorKey: "plans",
          header: "Plans",
          meta: {
            rows: {
              contentRenderType: ContentRenderType.HOVER,
              renderPopover: {
                title: "Plans",
                trigger: "click",
                position: "bottom",
                content: () => <div>Popover content</div>,
              },
            },
          },
        },
      ];

      render(<DataTable columns={columns} data={data} />);
      fireEvent.click(screen.getByText("2"));
      expect(screen.getByText("Popover content")).toBeInTheDocument();
      expect(within(screen.getByRole("dialog")).getByText("Plans")).toBeInTheDocument();
    });
  });

  describe("decisões de 17/11/2026 (teste da Proposta)", () => {
    const sortable: ColumnDef<MockPayment>[] = [
      { accessorKey: "email", header: "Email", size: 200 },
      {
        accessorKey: "amount",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Valor" />,
        meta: { prizm: { cellAlign: "right" } },
        size: 120,
      },
    ];

    it("visual da Table: cabeçalho foreground com 8px, célula de 52px", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      const th = screen.getByRole("columnheader", { name: "Email" });
      expect(th).toHaveClass("px-2", "text-foreground");
      expect(th).not.toHaveClass("text-foreground/40");
      expect(screen.getByText("test@example.com").closest("td")).toHaveClass("h-13", "p-2");
    });

    it("texto simples corta com o span do Tooltip; wrap quebra", () => {
      const cols: ColumnDef<MockPayment>[] = [
        { accessorKey: "email", header: "Email" },
        {
          accessorKey: "status",
          id: "situacao",
          header: "Situação",
          meta: { prizm: { wrap: true } },
        },
      ];
      render(<DataTable columns={cols} data={[mockData[0]]} />);
      expect(screen.getByText("test@example.com")).toHaveAttribute("data-slot", "table-cell-text");
      const wrapped = screen.getByText("pending");
      expect(wrapped.tagName).toBe("TD");
      expect(wrapped).toHaveClass("whitespace-normal");
    });

    it("ordena pelo cabeçalho e marca aria-sort", () => {
      render(<DataTable columns={sortable} data={mockData} />);
      const button = screen.getByRole("button", { name: "Valor" });
      fireEvent.click(button);
      expect(screen.getByRole("columnheader", { name: "Valor" })).toHaveAttribute(
        "aria-sort",
        "ascending",
      );
      fireEvent.click(button);
      expect(screen.getByRole("columnheader", { name: "Valor" })).toHaveAttribute(
        "aria-sort",
        "descending",
      );
      const firstRow = screen.getAllByRole("row")[1];
      expect(within(firstRow).getByText("admin@example.com")).toBeInTheDocument();
    });

    it("manualSorting não reordena os dados e avisa a mudança", () => {
      const onSortingChange = vi.fn();
      render(
        <DataTable
          columns={sortable}
          data={mockData}
          manualSorting
          onSortingChange={onSortingChange}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Valor" }));
      fireEvent.click(screen.getByRole("button", { name: "Valor" }));
      expect(onSortingChange).toHaveBeenCalled();
      const firstRow = screen.getAllByRole("row")[1];
      expect(within(firstRow).getByText("test@example.com")).toBeInTheDocument();
    });

    it("coluna à direita com tabular-nums", () => {
      render(<DataTable columns={sortable} data={mockData} />);
      expect(screen.getByText("100").closest("td")).toHaveClass("tabular-nums", "text-right");
    });

    it("linha clicável abre com Enter e Espaço, não com Enter num botão dentro", () => {
      const onRowClick = vi.fn();
      render(<DataTable columns={basicColumns} data={mockData} onRowClick={onRowClick} />);
      const row = screen.getByText("test@example.com").closest("tr")!;
      expect(row).toHaveAttribute("tabindex", "0");
      fireEvent.keyDown(row, { key: "Enter" });
      fireEvent.keyDown(row, { key: " " });
      expect(onRowClick).toHaveBeenCalledTimes(2);
      expect(onRowClick).toHaveBeenCalledWith(mockData[0]);
    });

    it("textos padrão em português", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          showColumnVisibility
          filters={[{ type: "search", columnId: "email" }]}
        />,
      );
      expect(screen.getByRole("button", { name: /colunas/i })).toBeInTheDocument();
      expect(screen.getByPlaceholderText("Buscar")).toBeInTheDocument();
    });

    it("linha selecionada em accent (decisão de 18/11)", () => {
      render(<DataTable columns={basicColumns} data={mockData} enableRowSelection />);
      const box = screen.getAllByRole("checkbox", { name: "Selecionar linha" })[0];
      fireEvent.click(box);
      const row = box.closest("tr")!;
      expect(row).toHaveAttribute("data-state", "selected");
      expect(row.className).toContain("data-[state=selected]:bg-accent");
    });

    it("linha de grupo: um tbody por grupo, com th scope=rowgroup e a contagem", () => {
      const { container } = render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          groupBy={(r) => (r.amount >= 200 ? "Acima de 200" : "Até 199")}
        />,
      );
      expect(container.querySelectorAll("tbody")).toHaveLength(2);
      const group = screen.getByRole("rowheader", { name: /Acima de 200/ });
      expect(group).toHaveAttribute("scope", "rowgroup");
      expect(group).toHaveAttribute("colspan", "3");
      expect(group).toHaveTextContent("2");
    });

    it("grupo que recolhe: botão com aria-expanded e aria-controls, linhas somem", () => {
      const onCollapsedGroupsChange = vi.fn();
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          groupBy={(r) => (r.amount >= 200 ? "Acima de 200" : "Até 199")}
          collapsibleGroups
          defaultCollapsedGroups={["Até 199"]}
          onCollapsedGroupsChange={onCollapsedGroupsChange}
        />,
      );
      const fechado = screen.getByRole("button", { name: /Até 199/ });
      expect(fechado).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByText("test@example.com")).toBeNull();
      const aberto = screen.getByRole("button", { name: /Acima de 200/ });
      expect(aberto).toHaveAttribute("aria-expanded", "true");
      const ids = aberto.getAttribute("aria-controls")!.split(" ");
      expect(ids).toHaveLength(2);
      expect(document.getElementById(ids[0])).toHaveTextContent("user@example.com");
      fireEvent.click(aberto);
      expect(screen.queryByText("user@example.com")).toBeNull();
      expect(onCollapsedGroupsChange).toHaveBeenLastCalledWith(["Até 199", "Acima de 200"]);
      fireEvent.click(fechado);
      expect(screen.getByText("test@example.com")).toBeInTheDocument();
      expect(screen.getByRole("rowheader", { name: /Até 199/ })).toHaveAttribute(
        "scope",
        "rowgroup",
      );
    });

    it("ações na toolbar", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          toolbarActions={<button>Nova proposta</button>}
        />,
      );
      expect(screen.getByRole("button", { name: "Nova proposta" })).toBeInTheDocument();
    });

    it("linha de resumo no tfoot, alinhada pela coluna", () => {
      const { container } = render(
        <DataTable
          columns={sortable}
          data={mockData}
          summaryRow={{ email: "Total", amount: "600" }}
        />,
      );
      const tfoot = container.querySelector("tfoot")!;
      expect(within(tfoot).getByText("Total")).toBeInTheDocument();
      expect(within(tfoot).getByText("600").closest("td")).toHaveClass("text-right");
    });

    it("linha de detalhe: botão com aria-expanded e aria-controls, detalhe embaixo", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          renderRowDetail={(r) => (r.id === "3" ? null : <p>Detalhe de {r.email}</p>)}
        />,
      );
      const button = screen.getByRole("button", { name: "Ver detalhes de pending" });
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(screen.getAllByRole("button", { name: /Ver detalhes/ })).toHaveLength(2);
      fireEvent.click(button);
      const open = screen.getByRole("button", { name: "Ocultar detalhes de pending" });
      expect(open).toHaveAttribute("aria-expanded", "true");
      const detail = screen.getByText("Detalhe de test@example.com").closest("tr")!;
      expect(open.getAttribute("aria-controls")).toBe(detail.id);
      expect(detail.previousElementSibling).toBe(open.closest("tr"));
    });

    it("carregando: linhas de Skeleton e aria-busy", () => {
      const { container } = render(
        <DataTable columns={basicColumns} data={mockData} isLoading loadingRows={3} />,
      );
      expect(container.querySelector("table")).toHaveAttribute("aria-busy", "true");
      expect(container.querySelectorAll("[data-slot=data-table-loading] tr")).toHaveLength(3);
      expect(screen.queryByText("test@example.com")).toBeNull();
    });

    it("erro: alerta com tentar novamente", () => {
      const onRetry = vi.fn();
      render(
        <DataTable
          columns={basicColumns}
          data={[]}
          error="Não foi possível carregar."
          onRetry={onRetry}
        />,
      );
      expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível carregar.");
      fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
      expect(onRetry).toHaveBeenCalled();
      expect(screen.queryByText("Nenhum resultado.")).toBeNull();
    });

    it("coluna fixa: primeira e última com sticky e deslocamento", () => {
      render(
        <DataTable
          columns={sortable}
          data={mockData}
          enableRowSelection
          stickyFirstColumn
          stickyLastColumn
          stickyHeader
        />,
      );
      const first = screen.getByText("test@example.com").closest("td")!;
      expect(first).toHaveClass("sticky");
      expect(first.style.left).toBe("40px");
      const last = screen.getByText("100").closest("td")!;
      expect(last).toHaveClass("sticky");
      expect(last.style.right).toBe("0px");
      expect(screen.getAllByRole("rowgroup")[0]).toHaveClass("sticky", "top-0");
    });

    it("paginação com o Pagination do Prizm: Anterior some na primeira página (GIES-2088)", () => {
      render(<DataTable columns={basicColumns} data={mockData} pagination={{ perPage: 1 }} />);
      expect(screen.queryByRole("button", { name: "Ir para a página anterior" })).toBeNull();
      const next = screen.getByRole("button", { name: "Ir para a próxima página" });
      expect(next).not.toHaveClass("rounded-full");
    });

    it("nome da tabela por aria-label", () => {
      render(<DataTable columns={basicColumns} data={mockData} aria-label="Propostas" />);
      expect(screen.getByRole("table", { name: "Propostas" })).toBeInTheDocument();
    });

    it("célula editável: Input sm, nome, inválido com mensagem, sem abrir a linha", () => {
      const onRowClick = vi.fn();
      const onChange = vi.fn();
      const cols: ColumnDef<MockPayment>[] = [
        { accessorKey: "email", header: "Email" },
        {
          id: "qtd",
          header: "Quantidade",
          cell: ({ row }) => (
            <DataTableEditableCell
              label={`Quantidade de ${row.original.email}`}
              value={-1}
              onChange={onChange}
              align="right"
              error="Não pode ser negativa"
            />
          ),
        },
      ];
      render(<DataTable columns={cols} data={[mockData[0]]} onRowClick={onRowClick} />);
      const input = screen.getByRole("textbox", { name: "Quantidade de test@example.com" });
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription("Não pode ser negativa");
      expect(input).toHaveClass("h-control-height-sm", "text-right");
      fireEvent.change(input, { target: { value: "3" } });
      expect(onChange).toHaveBeenCalledWith("3");
      fireEvent.click(input);
      fireEvent.keyDown(input, { key: "Enter" });
      expect(onRowClick).not.toHaveBeenCalled();
    });
  });

  describe("decisões de 18/11/2026", () => {
    it("filters type search com columnId: a tabela filtra a coluna", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          filters={[{ type: "search", columnId: "email", placeholder: "Buscar e-mail" }]}
        />,
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Buscar e-mail" }), {
        target: { value: "admin" },
      });
      expect(screen.getByText("admin@example.com")).toBeInTheDocument();
      expect(screen.queryByText("test@example.com")).not.toBeInTheDocument();
    });

    it("filters type search com onChange: o produto filtra, com espera", () => {
      vi.useFakeTimers();
      const onChange = vi.fn();
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          filters={[{ type: "search", value: "", onChange, placeholder: "Buscar" }]}
        />,
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Buscar" }), {
        target: { value: "acme" },
      });
      expect(onChange).not.toHaveBeenCalled();
      vi.advanceTimersByTime(400);
      expect(onChange).toHaveBeenCalledWith("acme");
      expect(screen.getByText("test@example.com")).toBeInTheDocument();
      vi.useRealTimers();
    });

    it("busca fica à esquerda, depois dos selects e do status (P4)", () => {
      const { container } = render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          showColumnVisibility
          filters={[
            { type: "search", columnId: "email", placeholder: "Buscar" },
            { id: "grupo", label: "Grupo", allLabel: "Todos", options: [], onChange: () => {} },
            { type: "status", value: "all", onChange: () => {} },
          ]}
        />,
      );
      const toolbar = container.querySelector("[data-slot=data-table] > div")!;
      const [left, right] = Array.from(toolbar.children);
      expect(
        within(left as HTMLElement).getByRole("textbox", { name: "Buscar" }),
      ).toBeInTheDocument();
      expect(within(right as HTMLElement).queryByRole("textbox")).toBeNull();
      const order = Array.from(left.querySelectorAll("input, button, [role=combobox]")).map(
        (e) => e.getAttribute("aria-label") ?? e.getAttribute("placeholder"),
      );
      expect(order.indexOf("Buscar")).toBe(order.length - 1);
    });

    it("pagination sem onPageChange: a tabela pagina, com perPage", () => {
      const muitos = Array.from({ length: 5 }, (_, i) => ({
        id: String(i),
        amount: i,
        status: "pending" as const,
        email: `u${i}@x.com`,
      }));
      render(<DataTable columns={basicColumns} data={muitos} pagination={{ perPage: 2 }} />);
      expect(screen.getByRole("status")).toHaveTextContent("Mostrando 2 de 5");
      expect(screen.getByRole("combobox", { name: "Linhas por página" })).toHaveTextContent("2");
      fireEvent.click(screen.getByRole("button", { name: "Ir para a próxima página" }));
      expect(screen.getByText("u2@x.com")).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("Mostrando 2 de 5");
      expect(screen.getByRole("button", { name: "2" })).toHaveAttribute("aria-current", "page");
    });

    it("pagination com onPageChange: o produto pagina; footer no mesmo rodapé", () => {
      const onPageChange = vi.fn();
      const { container } = render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          footer={<span>Total R$ 600</span>}
          pagination={{ currentPage: 1, totalPages: 4, totalRows: 40, perPage: 10, onPageChange }}
        />,
      );
      const footer = container.querySelector("[data-slot=data-table-footer]")!;
      expect(within(footer as HTMLElement).getByText("Total R$ 600")).toBeInTheDocument();
      expect(within(footer as HTMLElement).getByRole("status")).toHaveTextContent(
        "Mostrando 10 de 40",
      );
      // Sem onPerPageChange, o produto não troca as linhas por página: sem seletor.
      expect(screen.queryByRole("combobox", { name: "Linhas por página" })).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Ir para a próxima página" }));
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it("sub-linhas: botão na primeira coluna, linha pai aberta em accent, recuo", () => {
      type Item = { id: string; nome: string; filhos?: Item[] };
      const itens: Item[] = [
        { id: "a", nome: "Produto A", filhos: [{ id: "a1", nome: "Plano 1" }] },
        { id: "b", nome: "Produto B" },
      ];
      render(
        <DataTable<Item, unknown>
          columns={[{ accessorKey: "nome", header: "Produto" }]}
          data={itens}
          getRowId={(i) => i.id}
          getSubRows={(i) => i.filhos}
        />,
      );
      const pai = screen.getByText("Produto A").closest("tr")!;
      expect(pai).toHaveAttribute("data-expanded", "false");
      expect(screen.queryByText("Plano 1")).not.toBeInTheDocument();
      expect(screen.getAllByRole("button", { name: /Expandir/ })).toHaveLength(1);
      fireEvent.click(screen.getByRole("button", { name: "Expandir Produto A" }));
      expect(pai).toHaveAttribute("data-expanded", "true");
      expect(pai.className).toContain("data-[expanded=true]:bg-accent");
      const filho = screen.getByText("Plano 1").closest("tr")!;
      expect(filho).toHaveAttribute("data-depth", "1");
      expect(screen.getByText("Plano 1").closest("td")).toHaveClass("pl-10");
      const botao = screen.getByRole("button", { name: "Recolher Produto A" });
      expect(botao).toHaveAttribute("aria-expanded", "true");
      expect(botao.getAttribute("aria-controls")).toBe(filho.id);
    });

    it("sub-linhas e detalhe juntos: ficam as sub-linhas, com aviso", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      type Item = { id: string; nome: string; filhos?: Item[] };
      render(
        <DataTable<Item, unknown>
          columns={[{ accessorKey: "nome", header: "Produto" }]}
          data={[{ id: "a", nome: "Produto A", filhos: [{ id: "a1", nome: "Plano 1" }] }]}
          getSubRows={(i) => i.filhos}
          renderRowDetail={() => "detalhe"}
        />,
      );
      expect(screen.getByRole("button", { name: "Expandir Produto A" })).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /Ver detalhes/ })).toBeNull();
      warn.mockRestore();
    });

    it("contagem do grupo num Badge (P1)", () => {
      render(<DataTable columns={basicColumns} data={mockData} groupBy={(r) => r.status} />);
      const th = screen.getAllByRole("rowheader")[0];
      expect(th.querySelector("[data-slot=badge]")).toHaveTextContent("1");
    });

    it("barra de seleção com singular e plural (P3) e anúncio em role=status", () => {
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          enableRowSelection
          selectionBar={{
            entityName: { one: "pagamento selecionado", other: "pagamentos selecionados" },
          }}
        />,
      );
      const boxes = screen.getAllByRole("checkbox", { name: "Selecionar linha" });
      fireEvent.click(boxes[0]);
      expect(screen.getByRole("status")).toHaveTextContent("1 pagamento selecionado");
      fireEvent.click(boxes[1]);
      expect(screen.getByRole("status")).toHaveTextContent("2 pagamentos selecionados");
    });

    it("vazio e erro com py-20 (P6)", () => {
      const { container, rerender } = render(<DataTable columns={basicColumns} data={[]} />);
      expect(container.querySelector("[data-slot=data-table-empty]")).toHaveClass("py-20");
      rerender(<DataTable columns={basicColumns} data={[]} error="Falhou" />);
      expect(container.querySelector("[data-slot=data-table-error]")).toHaveClass("py-20");
    });

    it("menu de colunas com o título Colunas visíveis", () => {
      render(<DataTable columns={basicColumns} data={mockData} showColumnVisibility />);
      fireEvent.pointerDown(screen.getByRole("button", { name: /Colunas/ }), {
        button: 0,
        ctrlKey: false,
      });
      expect(screen.getByText("Colunas visíveis")).toBeInTheDocument();
    });
  });

  describe("Linha destacada (DS-99)", () => {
    it("marca a linha pelo id e anuncia em role=status", () => {
      render(<DataTable columns={basicColumns} data={mockData} highlightedRows={["2"]} />);
      const marked = screen.getAllByRole("row").filter((r) => r.hasAttribute("data-highlighted"));
      expect(marked).toHaveLength(1);
      expect(marked[0]).toHaveTextContent("user@example.com");
      expect(screen.getByRole("status")).toHaveTextContent("Registro criado");
    });

    it("plural e rótulo próprio", () => {
      const { rerender } = render(
        <DataTable columns={basicColumns} data={mockData} highlightedRows={["1", "2"]} />,
      );
      expect(screen.getByRole("status")).toHaveTextContent("2 registros criados");
      rerender(
        <DataTable
          columns={basicColumns}
          data={mockData}
          highlightedRows={["1"]}
          highlightedLabel="Pagamento criado"
        />,
      );
      expect(screen.getByRole("status")).toHaveTextContent("Pagamento criado");
    });

    it("sem highlightedRows não há região nem atributo", () => {
      render(<DataTable columns={basicColumns} data={mockData} />);
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(screen.getAllByRole("row").some((r) => r.hasAttribute("data-highlighted"))).toBe(
        false,
      );
    });

    it("onHighlightEnd recebe o id no fim da animação", () => {
      const onEnd = vi.fn();
      render(
        <DataTable
          columns={basicColumns}
          data={mockData}
          highlightedRows={["3"]}
          onHighlightEnd={onEnd}
        />,
      );
      const tr = screen.getAllByRole("row").find((r) => r.hasAttribute("data-highlighted"))!;
      endAnimation(tr, "prizm-row-highlight");
      expect(onEnd).toHaveBeenCalledWith("3");
    });
  });
});
