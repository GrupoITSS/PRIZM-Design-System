import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppHeader } from "./app-header";
import type { AppHeaderProps } from "./app-header.types";

const solucoes: AppHeaderProps["solutions"] = [
  { id: "documentos", name: "Documentos", description: "Controle de documentos.", href: "/documentos", learnMoreHref: "https://exemplo.com/documentos" },
  { id: "riscos", name: "Riscos", description: "Matrizes e planos de tratamento.", href: "/riscos", learnMoreHref: "https://exemplo.com/riscos" },
  { id: "ambiental", name: "Ambiental", description: "Licenças e indicadores.", href: "/ambiental", upsell: true },
];

const empresas = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `e${i}`, name: i === 0 ? "Empresa Padrão" : `Empresa ${i}` }));

function Header(extra: Partial<AppHeaderProps> = {}) {
  return (
    <AppHeader
      logo={<svg />}
      organizationName="Docnix"
      solutions={solucoes}
      currentSolutionId="riscos"
      onHelp={() => {}}
      user={{ name: "Ragde", initials: "RG" }}
      companies={empresas(3)}
      currentCompanyId="e0"
      {...extra}
    />
  );
}

describe("AppHeader · nomes e landmark (DS-102, etapa 4)", () => {
  it("é o banner da tela, com logo, solução, ajuda e conta nomeados", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Início · Docnix" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("button", { name: "Solução: Riscos" })).toHaveAttribute("aria-haspopup", "dialog");
    expect(screen.getByRole("button", { name: "Ajuda" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Conta de Ragde, Empresa Padrão" })).toBeInTheDocument();
  });

  it("o primeiro foco é o link de pular para o conteúdo (P3)", () => {
    render(<Header />);
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveTextContent("Pular para o conteúdo");
    expect(links[0]).toHaveAttribute("href", "#conteudo");
  });

  it("a ação de IA mantém o nome acessível mesmo quando só o ícone aparece (P1)", () => {
    const onClick = vi.fn();
    render(<Header aiAction={{ label: "Pergunte a Vanessa", onClick }} />);
    fireEvent.click(screen.getByRole("button", { name: "Pergunte a Vanessa" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("sem onHelp, não há botão de ajuda", () => {
    render(<Header onHelp={undefined} />);
    expect(screen.queryByRole("button", { name: "Ajuda" })).toBeNull();
  });
});

describe("AppLauncher · seletor de solução (P2)", () => {
  it("abre um diálogo nomeado com busca focada e a solução atual marcada", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Solução: Riscos" }));
    const dialog = screen.getByRole("dialog", { name: "Soluções" });
    const busca = within(dialog).getByRole("textbox", { name: "Localizar soluções" });
    expect(busca).toHaveFocus();
    const atual = within(dialog).getByRole("link", { name: /Riscos/ , current: "page" });
    expect(atual).toHaveAttribute("href", "/riscos");
  });

  it("filtra as soluções pela busca, sem diferenciar acento", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Solução: Riscos" }));
    const dialog = screen.getByRole("dialog", { name: "Soluções" });
    fireEvent.change(within(dialog).getByRole("textbox"), { target: { value: "licenca" } });
    expect(within(dialog).getByRole("link", { name: /Ambiental/ })).toBeInTheDocument();
    expect(within(dialog).queryByRole("link", { name: /Riscos/ })).toBeNull();
  });

  it("Saiba mais é link separado, que avisa que abre em nova aba", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Solução: Riscos" }));
    const saiba = screen.getByRole("link", { name: "Saiba mais sobre Documentos (abre em nova aba)" });
    expect(saiba).toHaveAttribute("target", "_blank");
    expect(saiba).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("solução não contratada ganha o selo Quero conhecer!", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Solução: Riscos" }));
    expect(screen.getByRole("link", { name: /Ambiental/ })).toHaveTextContent("Quero conhecer!");
  });
});

describe("Seletor de empresa no menu do usuário (D3)", () => {
  it("troca de empresa e marca a atual", () => {
    const onCompanyChange = vi.fn();
    render(<Header onCompanyChange={onCompanyChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Conta de Ragde, Empresa Padrão" }));
    const lista = screen.getByRole("list", { name: "Empresas" });
    expect(within(lista).getByRole("button", { name: "Empresa Padrão" })).toHaveAttribute("aria-current", "true");
    fireEvent.click(within(lista).getByRole("button", { name: "Empresa 2" }));
    expect(onCompanyChange).toHaveBeenCalledWith("e2");
  });

  it("até 7 empresas, sem busca; acima de 7, com busca", () => {
    const { unmount } = render(<Header companies={empresas(7)} />);
    fireEvent.click(screen.getByRole("button", { name: /Conta de Ragde/ }));
    expect(screen.queryByRole("textbox", { name: "Localizar empresa" })).toBeNull();
    unmount();
    render(<Header companies={empresas(8)} />);
    fireEvent.click(screen.getByRole("button", { name: /Conta de Ragde/ }));
    fireEvent.change(screen.getByRole("textbox", { name: "Localizar empresa" }), { target: { value: "7" } });
    expect(within(screen.getByRole("list", { name: "Empresas" })).getAllByRole("button")).toHaveLength(1);
  });

  it("com uma empresa só, o menu não mostra seletor", () => {
    render(<Header companies={empresas(1)} accountMenu={<button type="button">Sair</button>} />);
    fireEvent.click(screen.getByRole("button", { name: /Conta de Ragde/ }));
    expect(screen.queryByRole("list", { name: "Empresas" })).toBeNull();
    expect(screen.getByRole("button", { name: "Sair" })).toBeInTheDocument();
  });
});
