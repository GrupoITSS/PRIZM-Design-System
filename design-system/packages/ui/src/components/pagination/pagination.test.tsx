import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { buttonVariants } from "../button";
import { Pagination } from "./pagination";

const classesOf = (el: HTMLElement) => el.className.split(/\s+/);

describe("Pagination (PRIZM / shadcn)", () => {
  it("renderiza a navegação com nome em pt-BR, a página atual e o total", () => {
    render(<Pagination page={1} totalPages={5} />);
    expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "5" })).toBeInTheDocument();
  });

  it("marca a página atual com aria-current", () => {
    render(<Pagination page={2} totalPages={5} />);
    const current = screen.getByRole("button", { current: "page" });
    expect(current).toHaveTextContent("2");
  });

  it("chama onPageChange quando um número de página é clicado", () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} totalPages={5} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole("button", { name: "3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("chama onPageChange ao clicar em Anterior e em Próxima", () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} totalPages={5} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Ir para a página anterior" }));
    expect(onPageChange).toHaveBeenLastCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Ir para a próxima página" }));
    expect(onPageChange).toHaveBeenLastCalledWith(3);
  });

  it("textos padrão em pt-BR", () => {
    render(<Pagination page={3} totalPages={10} showFirstLast />);
    for (const t of ["Anterior", "Próxima", "Primeira", "Última"]) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
  });

  it("com getHref renderiza links", () => {
    render(<Pagination page={2} totalPages={5} getHref={(p) => `#page-${p}`} />);
    expect(screen.getByRole("link", { name: "3" })).toHaveAttribute("href", "#page-3");
  });

  it("aplica className ao nav", () => {
    const { container } = render(
      <Pagination page={1} totalPages={3} className="custom-pagination" />,
    );
    expect(container.querySelector("nav.custom-pagination")).toBeInTheDocument();
  });
});

describe("Pagination: decisões de 03/11/2026", () => {
  it("1: itens com o Button do Prizm, ghost nas páginas e outline na atual", () => {
    render(<Pagination page={2} totalPages={5} />);
    const atual = screen.getByRole("button", { name: "2" });
    const outra = screen.getByRole("button", { name: "3" });
    for (const c of buttonVariants({ variant: "outline", size: "default" }).split(" ")) {
      expect(classesOf(atual)).toContain(c);
    }
    for (const c of buttonVariants({ variant: "ghost", size: "default" }).split(" ")) {
      expect(classesOf(outra)).toContain(c);
    }
    expect(classesOf(outra)).toContain("min-w-control-height-md");
  });

  it("2: a página atual não é desabilitada e clicar nela não muda de página", () => {
    const onPageChange = vi.fn();
    render(<Pagination page={2} totalPages={5} onPageChange={onPageChange} />);
    const atual = screen.getByRole("button", { name: "2" });
    expect(atual).not.toBeDisabled();
    expect(atual).not.toHaveAttribute("aria-disabled");
    atual.focus();
    expect(atual).toHaveFocus();
    fireEvent.click(atual);
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("4: icon e icon-sm deixam os números quadrados; icon-sm não cai no tamanho md", () => {
    const { rerender } = render(<Pagination page={2} totalPages={5} size="icon" />);
    expect(classesOf(screen.getByRole("button", { name: "3" }))).toContain(
      "size-control-height-md",
    );
    rerender(<Pagination page={2} totalPages={5} size="icon-sm" />);
    const p = classesOf(screen.getByRole("button", { name: "3" }));
    expect(p).toContain("size-control-height-sm");
    expect(p).not.toContain("size-control-height-md");
  });

  it("5: First e Last opcionais, com ícone e aria-label", () => {
    const onPageChange = vi.fn();
    const { container } = render(
      <Pagination page={3} totalPages={10} showFirstLast onPageChange={onPageChange} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Ir para a primeira página" }));
    expect(onPageChange).toHaveBeenLastCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Ir para a última página" }));
    expect(onPageChange).toHaveBeenLastCalledWith(10);
    expect(container.querySelectorAll("button[data-nav] svg")).toHaveLength(4);
  });

  it("P1: em size icon, as setas ficam só com o ícone", () => {
    render(<Pagination page={2} totalPages={5} size="icon" showFirstLast />);
    const prev = screen.getByRole("button", { name: "Ir para a página anterior" });
    expect(prev).not.toHaveTextContent("Anterior");
    expect(prev.querySelector("svg")).toBeInTheDocument();
    expect(classesOf(prev)).toContain("size-control-height-md");
  });

  it("P2: showIcons={false} deixa as setas e First/Last só com texto", () => {
    const { container } = render(
      <Pagination page={2} totalPages={5} showFirstLast showIcons={false} />,
    );
    expect(container.querySelectorAll("button svg")).toHaveLength(0);
    expect(screen.getByText("Anterior")).toBeInTheDocument();
  });

  it("iconsOnly: só as setas, com ícone, sem números", () => {
    render(<Pagination page={2} totalPages={10} iconsOnly />);
    const next = screen.getByRole("button", { name: "Ir para a próxima página" });
    expect(next).not.toHaveTextContent("Próxima");
    expect(screen.queryByRole("button", { name: "2" })).not.toBeInTheDocument();
  });
});

describe("Pagination: acessibilidade (pendências de 03/11/2026)", () => {
  it("pendência 2: 'Mais páginas' chega ao leitor de tela; só o ícone é aria-hidden", () => {
    const { container } = render(<Pagination page={5} totalPages={20} />);
    const textos = screen.getAllByText("Mais páginas");
    expect(textos.length).toBe(2);
    for (const t of textos) expect(t.closest("[aria-hidden]")).toBeNull();
    for (const svg of container.querySelectorAll("li > span svg")) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("nas pontas, a seta some e o foco vai para a página atual (WCAG 2.4.3)", () => {
    function Controlada() {
      const [page, setPage] = React.useState(4);
      return <Pagination page={page} totalPages={5} onPageChange={setPage} />;
    }
    render(<Controlada />);
    const next = screen.getByRole("button", { name: "Ir para a próxima página" });
    next.focus();
    fireEvent.click(next);
    expect(screen.queryByRole("button", { name: "Ir para a próxima página" })).toBeNull();
    expect(screen.getByRole("button", { current: "page" })).toHaveTextContent("5");
    expect(screen.getByRole("button", { current: "page" })).toHaveFocus();
  });

  it("iconsOnly: sem números, o foco vai para a seta que sobrou", () => {
    function Controlada() {
      const [page, setPage] = React.useState(4);
      return <Pagination page={page} totalPages={5} iconsOnly onPageChange={setPage} />;
    }
    render(<Controlada />);
    const next = screen.getByRole("button", { name: "Ir para a próxima página" });
    next.focus();
    fireEvent.click(next);
    expect(screen.getByRole("button", { name: "Ir para a página anterior" })).toHaveFocus();
  });

  it("Anterior e Primeira somem na primeira página; Próxima e Última, na última", () => {
    const { rerender } = render(<Pagination page={1} totalPages={5} showFirstLast />);
    expect(screen.queryByRole("button", { name: "Ir para a página anterior" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Ir para a primeira página" })).toBeNull();
    expect(screen.getByRole("button", { name: "Ir para a próxima página" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ir para a última página" })).toBeInTheDocument();
    rerender(<Pagination page={5} totalPages={5} showFirstLast />);
    expect(screen.queryByRole("button", { name: "Ir para a próxima página" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Ir para a última página" })).toBeNull();
    expect(screen.getByRole("button", { name: "Ir para a página anterior" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ir para a primeira página" })).toBeInTheDocument();
  });

  it("no meio, as quatro setas aparecem", () => {
    render(<Pagination page={3} totalPages={5} showFirstLast />);
    for (const n of ["primeira", "última"]) {
      expect(screen.getByRole("button", { name: `Ir para a ${n} página` })).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: "Ir para a página anterior" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ir para a próxima página" })).toBeInTheDocument();
  });
});

describe("Pagination: uma página só (30/11/2026)", () => {
  it("sem resumo, não renderiza nada", () => {
    const { container } = render(<Pagination page={1} totalPages={1} showFirstLast />);
    expect(container).toBeEmptyDOMElement();
  });

  it("totalPages 0 também não renderiza a navegação", () => {
    const { container } = render(<Pagination page={1} totalPages={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("com resumo, fica o seletor e o total, sem nada de trocar de página", () => {
    render(
      <Pagination
        page={1}
        totalPages={1}
        onPageChange={() => {}}
        pageSize={10}
        onPageSizeChange={() => {}}
        totalItems={3}
      />,
    );
    expect(screen.getByRole("combobox", { name: "Linhas por página" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Mostrando 3 de 3");
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByRole("button", { name: /página/i })).toBeNull();
    expect(screen.queryByText("Mais páginas")).toBeNull();
  });

  it("showNav={false} deixa só o resumo, mesmo com várias páginas", () => {
    render(
      <Pagination page={1} totalPages={5} showNav={false} pageSize={10} totalItems={50} />,
    );
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Mostrando 10 de 50");
  });
});

describe("Pagination: combinações inválidas (decisão de 03/11/2026)", () => {
  it("avisa no console com iconsOnly e showPrevNext={false}", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(
      <Pagination page={1} totalPages={5} iconsOnly showPrevNext={false} onPageChange={() => {}} />,
    );
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("não mostra nada"));
    warn.mockRestore();
  });

  it("avisa no console sem onPageChange e sem getHref", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<Pagination page={1} totalPages={5} />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("não fazem nada"));
    warn.mockRestore();
  });

  it("não avisa no uso normal", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<Pagination page={1} totalPages={5} onPageChange={() => {}} />);
    render(<Pagination page={1} totalPages={5} getHref={(p) => `?page=${p}`} />);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  describe("GIES-2088: janela de páginas e linhas por página", () => {
    const itens = () =>
      screen
        .getByRole("list")
        .querySelectorAll("li")
        .length;
    const numeros = () =>
      Array.from(screen.getByRole("list").querySelectorAll("li"))
        .map((li) =>
          li.textContent?.includes("Mais páginas") || li.querySelector('[aria-label^="Mais páginas"]')
            ? "…"
            : li.textContent?.trim(),
        )
        .filter((t) => t && /^(\d+|…)$/.test(t));

    it("a janela tem sempre 7 itens (siblingCount=1): começo, meio e fim", () => {
      const { rerender } = render(<Pagination page={1} totalPages={20} onPageChange={() => {}} showPrevNext={false} />);
      expect(numeros()).toEqual(["1", "2", "3", "4", "5", "…", "20"]);
      rerender(<Pagination page={10} totalPages={20} onPageChange={() => {}} showPrevNext={false} />);
      expect(numeros()).toEqual(["1", "…", "9", "10", "11", "…", "20"]);
      rerender(<Pagination page={20} totalPages={20} onPageChange={() => {}} showPrevNext={false} />);
      expect(numeros()).toEqual(["1", "…", "16", "17", "18", "19", "20"]);
      for (const p of [1, 4, 5, 10, 16, 17, 20]) {
        rerender(<Pagination page={p} totalPages={20} onPageChange={() => {}} showPrevNext={false} />);
        expect(itens()).toBe(7);
      }
    });

    it("reticências não escondem uma página só", () => {
      render(<Pagination page={4} totalPages={20} onPageChange={() => {}} showPrevNext={false} />);
      expect(numeros()).toEqual(["1", "2", "3", "4", "5", "…", "20"]);
    });

    it("sem pageSize nem totalItems, só a navegação (sem barra)", () => {
      const { container } = render(<Pagination page={1} totalPages={5} onPageChange={() => {}} />);
      expect(container.querySelector("[data-slot=pagination-bar]")).toBeNull();
    });

    it("com pageSize, onPageSizeChange e totalItems: seletor e total à esquerda, navegação à direita", () => {
      const { container } = render(
        <Pagination
          page={2}
          totalPages={3}
          onPageChange={() => {}}
          pageSize={10}
          onPageSizeChange={() => {}}
          totalItems={23}
        />,
      );
      const bar = container.querySelector("[data-slot=pagination-bar]") as HTMLElement;
      expect(bar).not.toBeNull();
      const resumo = bar.querySelector("[data-slot=pagination-summary]") as HTMLElement;
      expect(resumo.nextElementSibling?.tagName).toBe("NAV");
      expect(screen.getByRole("combobox", { name: "Linhas por página" })).toHaveTextContent("10");
      expect(screen.getByRole("status")).toHaveTextContent("Mostrando 10 de 23");
      expect(resumo.querySelector("[data-orientation=vertical]")).not.toBeNull();
    });

    it("total na última página e com zero itens", () => {
      const { rerender } = render(
        <Pagination page={3} totalPages={3} onPageChange={() => {}} pageSize={10} totalItems={23} />,
      );
      expect(screen.getByRole("status")).toHaveTextContent("Mostrando 3 de 23");
      rerender(<Pagination page={1} totalPages={1} onPageChange={() => {}} pageSize={10} totalItems={0} />);
      expect(screen.getByRole("status")).toHaveTextContent("Mostrando 0 de 0");
    });

    it("resumo: quantos itens a página mostra, do total (3 de 3, 10 de 20, 10 de 23, 3 de 23)", () => {
      const casos: [number, number, number, number, string][] = [
        // [page, totalPages, pageSize, totalItems, texto]
        [1, 1, 10, 3, "Mostrando 3 de 3"],
        [1, 2, 10, 20, "Mostrando 10 de 20"],
        [2, 2, 10, 20, "Mostrando 10 de 20"],
        [2, 3, 10, 23, "Mostrando 10 de 23"],
        [3, 3, 10, 23, "Mostrando 3 de 23"],
        [1, 1, 25, 10, "Mostrando 10 de 10"],
      ];
      for (const [page, totalPages, pageSize, totalItems, texto] of casos) {
        const { unmount } = render(
          <Pagination page={page} totalPages={totalPages} pageSize={pageSize} totalItems={totalItems} />,
        );
        expect(screen.getByRole("status")).toHaveTextContent(texto);
        unmount();
      }
    });

    it("formatTotal recebe start, end, count e total (dá para voltar à faixa 1–10)", () => {
      render(
        <Pagination
          page={2}
          totalPages={3}
          pageSize={10}
          totalItems={23}
          formatTotal={({ start, end, count, total }) => `${start}–${end} (${count}) de ${total}`}
        />,
      );
      expect(screen.getByRole("status")).toHaveTextContent("11–20 (10) de 23");
    });

    it("em contêiner estreito, Anterior e Próxima ficam só com o ícone e mantêm o nome", () => {
      const { container } = render(
        <Pagination page={2} totalPages={20} onPageChange={() => {}} pageSize={10} totalItems={200} />,
      );
      expect(container.querySelector('[data-slot="pagination-bar"]')).toHaveClass(
        "@container/pagination",
      );
      const prev = screen.getByRole("button", { name: "Ir para a página anterior" });
      expect(prev.querySelector("span")).toHaveClass("hidden", "@lg/pagination:inline");
      expect(prev).toHaveClass("@max-lg/pagination:aspect-square");
    });
  });
});

describe("Pagination: reticências clicáveis (30/11/2026)", () => {
  function Controlada({ start, total }: { start: number; total: number }) {
    const [page, setPage] = React.useState(start);
    return <Pagination page={page} totalPages={total} onPageChange={setPage} />;
  }

  it("a reticência da esquerda lista só as páginas antes da atual", () => {
    render(<Controlada start={20} total={30} />);
    fireEvent.click(screen.getByRole("button", { name: "Mais páginas: páginas 2 a 18" }));
    const painel = screen.getByRole("dialog", { name: "Páginas escondidas: páginas 2 a 18" });
    const numeros = Array.from(painel.querySelectorAll("button")).map((b) => Number(b.textContent));
    expect(numeros[0]).toBe(2);
    expect(numeros[numeros.length - 1]).toBe(18);
    expect(Math.max(...numeros)).toBeLessThan(20);
  });

  it("a reticência da direita lista só as páginas depois da atual", () => {
    render(<Controlada start={5} total={30} />);
    fireEvent.click(screen.getByRole("button", { name: /Mais páginas: páginas 7 a 29/ }));
    const painel = screen.getByRole("dialog");
    const numeros = Array.from(painel.querySelectorAll("button")).map((b) => Number(b.textContent));
    expect(Math.min(...numeros)).toBeGreaterThan(5);
    expect(numeros[numeros.length - 1]).toBe(29);
  });

  it("no meio, as duas reticências abrem listas diferentes", () => {
    render(<Controlada start={15} total={30} />);
    expect(screen.getByRole("button", { name: "Mais páginas: páginas 2 a 13" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mais páginas: páginas 17 a 29" })).toBeInTheDocument();
  });

  it("escolher uma página muda a página, fecha o painel e leva o foco para a página atual", () => {
    render(<Controlada start={20} total={30} />);
    fireEvent.click(screen.getByRole("button", { name: /Mais páginas: páginas 2 a 18/ }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "3" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    const atual = screen.getByRole("button", { current: "page" });
    expect(atual).toHaveTextContent("3");
    expect(atual).toHaveFocus();
  });

  it("o painel tem até 5 colunas e encolhe para a largura do conteúdo com menos páginas", () => {
    const cols = () =>
      (screen.getByRole("dialog").querySelector("ul") as HTMLElement).style.gridTemplateColumns;
    const { unmount } = render(<Controlada start={20} total={30} />);
    fireEvent.click(screen.getByRole("button", { name: /Mais páginas: páginas 2 a 18/ }));
    expect(cols()).toBe("repeat(5, minmax(0, 1fr))");
    unmount();
    render(<Controlada start={5} total={9} />);
    fireEvent.click(screen.getByRole("button", { name: "Mais páginas: páginas 2 a 3" }));
    expect(cols()).toBe("repeat(2, minmax(0, 1fr))");
  });

  it("com getHref, o painel traz links", () => {
    render(<Pagination page={20} totalPages={30} getHref={(p) => `#p${p}`} />);
    fireEvent.click(screen.getByRole("button", { name: /Mais páginas: páginas 2 a 18/ }));
    expect(within(screen.getByRole("dialog")).getByRole("link", { name: "3" })).toHaveAttribute(
      "href",
      "#p3",
    );
  });

  it("sem onPageChange e sem getHref, a reticência fica sem ação", () => {
    render(<Pagination page={20} totalPages={30} />);
    expect(screen.queryByRole("button", { name: /Mais páginas/ })).toBeNull();
    expect(screen.getAllByText("Mais páginas").length).toBe(2);
  });

  it("até 7 páginas não tem reticência", () => {
    render(<Controlada start={3} total={7} />);
    expect(screen.queryByRole("button", { name: /Mais páginas/ })).toBeNull();
  });
});
