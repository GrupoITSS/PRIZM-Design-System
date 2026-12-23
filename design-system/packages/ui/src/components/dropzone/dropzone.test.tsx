import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Dropzone } from "./dropzone";

function createFile(name: string, type: string) {
  return new File(["dummy"], name, { type });
}

describe("Dropzone (PRIZM / shadcn)", () => {
  it("renderiza os textos padrão", () => {
    render(<Dropzone />);

    expect(screen.getByText(/clique aqui/i)).toBeInTheDocument();
    expect(screen.getByText(/ou arraste os arquivos nesta área/i)).toBeInTheDocument();
  });

  it("chama onFileSelect e onFilesChange quando um arquivo aceito é selecionado via input", () => {
    const handleSelect = vi.fn();
    const handleChange = vi.fn();

    render(<Dropzone accept=".pdf" onFileSelect={handleSelect} onFilesChange={handleChange} />);

    const input = screen.getByLabelText(/clique aqui/i) as HTMLInputElement | null;

    expect(input).not.toBeNull();

    const file = createFile("documento.pdf", "application/pdf");

    fireEvent.change(input as HTMLInputElement, {
      target: { files: [file] },
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith([file]);
    expect(handleSelect).toHaveBeenCalledTimes(1);
    expect(handleSelect).toHaveBeenCalledWith(file);
  });

  it("filtra arquivos inválidos com base em accept e chama onInvalidFiles", () => {
    const handleInvalid = vi.fn();
    const handleChange = vi.fn();

    render(
      <Dropzone accept={[".pdf"]} onInvalidFiles={handleInvalid} onFilesChange={handleChange} />,
    );

    const label = screen.getByText(/clique aqui/i).closest("label")!;
    const validFile = createFile("ok.pdf", "application/pdf");
    const invalidFile = createFile("nope.png", "image/png");

    fireEvent.drop(label, {
      dataTransfer: {
        files: [validFile, invalidFile],
      },
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith([validFile]);
    expect(handleInvalid).toHaveBeenCalledTimes(1);
    expect(handleInvalid).toHaveBeenCalledWith([invalidFile], [{ file: invalidFile, reason: "type" }]);
  });

  it("omit secondary line quando secondaryLabel é string vazia", () => {
    render(<Dropzone secondaryLabel="" />);

    expect(screen.getByText(/clique aqui/i)).toBeInTheDocument();
    expect(screen.queryByText(/ou arraste os arquivos nesta área/i)).not.toBeInTheDocument();
  });

  it("não permite interação quando disabled = true", () => {
    const handleSelect = vi.fn();

    render(<Dropzone disabled onFileSelect={handleSelect} />);

    const label = screen.getByText(/clique aqui/i).closest("label")!;
    const file = createFile("file.pdf", "application/pdf");

    fireEvent.drop(label, {
      dataTransfer: {
        files: [file],
      },
    });

    expect(handleSelect).not.toHaveBeenCalled();
  });

  it("não permite drop quando loading = true", () => {
    const handleSelect = vi.fn();

    render(<Dropzone loading onFileSelect={handleSelect} />);

    const label = screen.getByText(/clique aqui/i).closest("label")!;
    const file = createFile("file.pdf", "application/pdf");

    fireEvent.drop(label, {
      dataTransfer: {
        files: [file],
      },
    });

    expect(handleSelect).not.toHaveBeenCalled();
  });

  it("sem multiple, soltar vários arquivos entrega só o primeiro aceito e recusa os outros", () => {
    const handleChange = vi.fn();
    const handleInvalid = vi.fn();
    render(<Dropzone accept=".pdf" onFilesChange={handleChange} onInvalidFiles={handleInvalid} />);
    const png = createFile("foto.png", "image/png");
    const a = createFile("a.pdf", "application/pdf");
    const b = createFile("b.pdf", "application/pdf");

    fireEvent.drop(screen.getByText(/clique aqui/i).closest("label")!, {
      dataTransfer: { files: [png, a, b] },
    });

    expect(handleChange).toHaveBeenCalledWith([a]);
    expect(handleInvalid).toHaveBeenCalledWith(
      [png, b],
      [
        { file: png, reason: "type" },
        { file: b, reason: "count" },
      ],
    );
  });

  it("com multiple, entrega todos os aceitos", () => {
    const handleChange = vi.fn();
    render(<Dropzone multiple onFilesChange={handleChange} />);
    const files = [createFile("a.pdf", "application/pdf"), createFile("b.pdf", "application/pdf")];
    fireEvent.drop(screen.getByText(/clique aqui/i).closest("label")!, { dataTransfer: { files } });
    expect(handleChange).toHaveBeenCalledWith(files);
  });

  it("maxSize recusa o arquivo maior e aceita o do tamanho exato", () => {
    const handleSelect = vi.fn();
    const handleInvalid = vi.fn();
    // createFile gera arquivos de 5 bytes
    const { rerender } = render(
      <Dropzone maxSize={4} onFileSelect={handleSelect} onInvalidFiles={handleInvalid} />,
    );
    const file = createFile("a.csv", "text/csv");
    fireEvent.change(screen.getByLabelText(/clique aqui/i), { target: { files: [file] } });
    expect(handleSelect).not.toHaveBeenCalled();
    expect(handleInvalid).toHaveBeenCalledWith([file], [{ file, reason: "size" }]);

    rerender(<Dropzone maxSize={5} onFileSelect={handleSelect} onInvalidFiles={handleInvalid} />);
    fireEvent.change(screen.getByLabelText(/clique aqui/i), { target: { files: [file] } });
    expect(handleSelect).toHaveBeenCalledWith(file);
  });

  it("sm: a descrição fica dentro da área e não entra no nome do campo", () => {
    render(<Dropzone size="sm" description="Um arquivo por vez, no formato CSV" />);
    const area = screen.getByText(/clique aqui/i).closest("label")!;
    expect(area).toHaveAttribute("data-size", "sm");
    expect(area).toContainElement(screen.getByText("Um arquivo por vez, no formato CSV"));
    const input = area.querySelector("input")!;
    expect(input).toHaveAccessibleName("Clique aqui ou arraste os arquivos nesta área");
    expect(input).toHaveAccessibleDescription("Um arquivo por vez, no formato CSV");
  });

  describe("acessibilidade", () => {
    it("o anel de foco vem do campo de arquivo, não do label", () => {
      render(<Dropzone />);
      const label = screen.getByText(/clique aqui/i).closest("label");
      expect(label?.className).toContain("has-[:focus-visible]:ring-2");
      expect(label?.className).not.toMatch(/(^|\s)focus-visible:ring/);
    });

    it.each(["default", "sm"] as const)(
      "%s: a mensagem de erro é anunciada, também quando a recusa se repete",
      (size) => {
        const { rerender } = render(<Dropzone size={size} accept=".pdf" description="Só PDF" />);
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
        const recusar = () => {
          fireEvent.drop(screen.getByText(/clique aqui/i).closest("label")!, {
            dataTransfer: { files: [createFile("foto.png", "image/png")] },
          });
        };
        recusar();
        rerender(<Dropzone size={size} accept=".pdf" invalid description="Não é um PDF" />);
        const primeira = screen.getByRole("alert");
        expect(primeira).toHaveTextContent("Não é um PDF");
        recusar();
        expect(screen.getByRole("alert")).not.toBe(primeira);
        expect(document.querySelector("input")).toHaveAccessibleDescription("Não é um PDF");
      },
    );

    it("passa aria-invalid e aria-describedby para o campo, não para o label", () => {
      render(<Dropzone invalid description="Formato não aceito" />);
      const input = screen.getByLabelText(/clique aqui/i);
      const label = screen.getByText(/clique aqui/i).closest("label");
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription("Formato não aceito");
      expect(label).not.toHaveAttribute("aria-invalid");
    });

    it("avisa no console, em desenvolvimento, quando é inválido sem mensagem", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<Dropzone invalid />);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("Dropzone"));
      warn.mockRestore();
    });

    it("expõe o spinner de envio como status", () => {
      render(<Dropzone loading />);
      expect(screen.getByRole("status", { name: "Enviando arquivos" })).toBeInTheDocument();
    });

    it("mantém o ícone decorativo oculto fora do carregamento", () => {
      const { container } = render(<Dropzone />);
      expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
    });
  });
});
