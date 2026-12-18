import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FileItem, FileList } from "../item";
import type { FileItemData } from "./file-item.types";

describe("FileItem", () => {
  const pdfFile: FileItemData = {
    id: "f1",
    name: "report.pdf",
    size: 2_400_000,
    mimeType: "application/pdf",
    status: "PROCESSED",
  };

  it("renderiza o nome do arquivo", () => {
    render(<FileItem file={pdfFile} />);
    expect(screen.getByText("report.pdf")).toBeInTheDocument();
  });

  it("renderiza meta com tipo e tamanho", () => {
    render(<FileItem file={pdfFile} />);
    expect(screen.getByText("PDF · 2.3 MB")).toBeInTheDocument();
  });

  it("renderiza tipo sem tamanho quando size não é fornecido", () => {
    render(<FileItem file={{ id: "f2", name: "notes.txt" }} />);
    expect(screen.getByText("TXT")).toBeInTheDocument();
  });

  it("aplica data-file-id e data-file-status", () => {
    render(<FileItem file={pdfFile} />);
    const el = document.querySelector("[data-file-id='f1']");
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("data-file-status", "PROCESSED");
  });

  it("renderiza botão de remoção quando removable=true", () => {
    render(<FileItem file={pdfFile} removable />);
    expect(screen.getByLabelText("Remover report.pdf")).toBeInTheDocument();
  });

  it("não renderiza botão de remoção quando removable=false (default)", () => {
    render(<FileItem file={pdfFile} />);
    expect(screen.queryByLabelText("Remover report.pdf")).not.toBeInTheDocument();
  });

  it("chama onRemove ao clicar no botão de remoção", () => {
    const onRemove = vi.fn();
    render(<FileItem file={pdfFile} removable onRemove={onRemove} />);
    fireEvent.click(screen.getByLabelText("Remover report.pdf"));
    expect(onRemove).toHaveBeenCalledWith("f1");
  });

  it("renderiza label de status baseado em status=PROCESSED", () => {
    render(<FileItem file={pdfFile} />);
    expect(screen.getByText("Processado")).toBeInTheDocument();
  });

  it("renderiza label de status baseado em status=WAITING", () => {
    const waitingFile: FileItemData = {
      ...pdfFile,
      id: "f2",
      status: "WAITING",
    };
    render(<FileItem file={waitingFile} />);
    expect(screen.getByText("Aguardando")).toBeInTheDocument();
  });

  it("usa a variante outline com fundo de card como padrão", () => {
    render(<FileItem file={pdfFile} />);
    const el = document.querySelector("[data-slot='item']");
    expect(el).toHaveAttribute("data-variant", "outline");
    expect(el).toHaveClass("bg-card");
  });

  it("não é interativo por padrão", () => {
    render(<FileItem file={pdfFile} />);
    const el = document.querySelector("[data-file-id='f1']");
    expect(el).not.toHaveAttribute("data-interactive");
  });

  it("aplica classes de hover quando interactive=true", () => {
    render(<FileItem file={pdfFile} interactive />);
    const el = document.querySelector("[data-file-id='f1']");
    expect(el).toHaveAttribute("data-interactive", "");
    expect(el?.className ?? "").toContain("hover:bg-accent/50");
  });
});

describe("FileList", () => {
  const files: FileItemData[] = [
    { id: "a", name: "doc.pdf", size: 100_000, mimeType: "application/pdf" },
    { id: "b", name: "img.png", size: 200_000, mimeType: "image/png" },
    { id: "c", name: "data.csv", size: 50_000, mimeType: "text/csv" },
  ];

  it("renderiza todos os arquivos", () => {
    render(<FileList files={files} />);
    expect(screen.getByText("doc.pdf")).toBeInTheDocument();
    expect(screen.getByText("img.png")).toBeInTheDocument();
    expect(screen.getByText("data.csv")).toBeInTheDocument();
  });

  it("renderiza container com data-slot file-list", () => {
    render(<FileList files={files} />);
    expect(document.querySelector("[data-slot='file-list']")).toBeInTheDocument();
  });

  it("renderiza container vazio quando não há arquivos", () => {
    render(<FileList files={[]} />);
    const list = document.querySelector("[data-slot='file-list']");
    expect(list).toBeInTheDocument();
    expect(list?.children.length).toBe(0);
  });

  it("renderiza botões de remoção quando removable=true", () => {
    render(<FileList files={files} removable />);
    expect(screen.getByLabelText("Remover doc.pdf")).toBeInTheDocument();
    expect(screen.getByLabelText("Remover img.png")).toBeInTheDocument();
    expect(screen.getByLabelText("Remover data.csv")).toBeInTheDocument();
  });

  it("chama onRemove com o id correto", () => {
    const onRemove = vi.fn();
    render(<FileList files={files} removable onRemove={onRemove} />);
    fireEvent.click(screen.getByLabelText("Remover img.png"));
    expect(onRemove).toHaveBeenCalledWith("b");
  });
});

describe("FileItem — acessibilidade", () => {
  const file: FileItemData = {
    id: "f1",
    name: "report.pdf",
    mimeType: "application/pdf",
    status: "PROCESSING",
  };

  it("anuncia o status como role status", () => {
    render(<FileItem file={file} />);
    expect(screen.getByRole("status")).toHaveTextContent("Processando");
  });

  it("usa texto sem cor de aviso no status, para manter o contraste", () => {
    render(<FileItem file={file} />);
    expect(screen.getByRole("status").className).toContain("text-foreground");
  });

  it("oculta o ícone do tipo de arquivo", () => {
    const { container } = render(<FileItem file={file} />);
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("o botão de remover tem anel de 3px com offset, como o Button", () => {
    render(<FileItem file={file} removable />);
    const cls = screen.getByLabelText("Remover report.pdf").className;
    expect(cls).toContain("focus-visible:ring-[3px]");
    expect(cls).toContain("focus-visible:ring-offset-2");
  });

  it("o hover do item clicável é accent/50, igual ao Item", () => {
    const { container } = render(<FileItem file={file} interactive />);
    expect(container.firstElementChild?.className).toContain("hover:bg-accent/50");
  });

  it("a lista com rolagem é uma região com nome e entra no Tab", () => {
    render(<FileList files={[file]} scrollable />);
    const region = screen.getByRole("region", { name: "Lista de arquivos" });
    expect(region).toHaveAttribute("tabindex", "0");
  });

  it("a lista sem rolagem não vira região nem entra no Tab", () => {
    const { container } = render(<FileList files={[file]} />);
    const list = container.querySelector('[data-slot="file-list"]');
    expect(list).not.toHaveAttribute("role");
    expect(list).not.toHaveAttribute("tabindex");
  });
});

