import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppHeader } from "./app-header";
import { appHeaderDefaultLabels, fillAppHeaderLabel, resolveAppHeaderLabels } from "./app-header.labels";
import type { AppHeaderProps } from "./app-header.types";

// Pedido 16 do CMS: portal público, estados do launcher, textos traduzíveis e botão da IA.
const solucoes: AppHeaderProps["solutions"] = [
  { id: "documentos", name: "Documentos", description: "Controle de documentos.", href: "/documentos", learnMoreHref: "https://exemplo.com/documentos" },
  { id: "ambiental", name: "Ambiental", description: "Licenças e indicadores.", href: "/ambiental", upsell: true },
];

function Header(extra: Partial<AppHeaderProps> = {}) {
  return (
    <AppHeader
      logo={<svg />}
      organizationName="Docnix"
      solutions={solucoes}
      currentSolutionId="documentos"
      onHelp={() => {}}
      user={{ name: "Ragde", initials: "RG" }}
      {...extra}
    />
  );
}

describe("AppHeader · visitante sem login (portal público)", () => {
  it("sem user, não há avatar nem menu da conta", () => {
    render(<Header user={undefined} trailingSlot={<a href="/entrar">Entrar</a>} />);
    expect(screen.queryByRole("button", { name: /Conta de/ })).toBeNull();
    expect(document.querySelector("[data-slot=app-header-user]")).toBeNull();
    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute("href", "/entrar");
  });

  it("o trailingSlot fica no fim do header, depois do usuário quando ele existe", () => {
    render(<Header trailingSlot={<a href="/entrar">Entrar</a>} />);
    const conta = document.querySelector("[data-slot=app-header-account]") as HTMLElement;
    const ultimo = conta.lastElementChild as HTMLElement;
    expect(ultimo).toHaveAttribute("data-slot", "app-header-trailing");
    expect(conta.querySelector("[data-slot=app-header-user]")).not.toBeNull();
  });

  it("separador só aparece quando há o que separar", () => {
    const { unmount } = render(<Header user={undefined} onHelp={undefined} trailingSlot={<a href="/entrar">Entrar</a>} />);
    expect(document.querySelector("[data-slot=app-header-account] [data-orientation=vertical]")).toBeNull();
    unmount();
    render(<Header user={undefined} trailingSlot={<a href="/entrar">Entrar</a>} />);
    expect(document.querySelector("[data-slot=app-header-account] [data-orientation=vertical]")).not.toBeNull();
  });

  it("sem user e sem trailingSlot, o header ainda renderiza (companies e accountMenu não se aplicam)", () => {
    render(<Header user={undefined} companies={[{ id: "a", name: "A" }, { id: "b", name: "B" }]} accountMenu={<b>menu</b>} />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.queryByText("menu")).toBeNull();
  });
});

describe("AppLauncher · estados de carga (solutionsLoading, solutionsError)", () => {
  const abrir = () => {
    fireEvent.click(screen.getByRole("button", { name: /Solução: / }));
    return screen.getByRole("dialog", { name: "Soluções" });
  };

  it("carregando: avisa no painel e mantém a lista que já existe", () => {
    render(<Header solutionsLoading solutions={[solucoes[0]]} />);
    const dialog = abrir();
    expect(within(dialog).getByRole("status")).toHaveTextContent("Carregando soluções…");
    expect(within(dialog).getAllByRole("link", { name: /Documentos/ }).length).toBeGreaterThan(0);
  });

  it("erro: mostra o aviso e o Tentar novamente, que chama onRetrySolutions", () => {
    const onRetrySolutions = vi.fn();
    render(<Header solutionsError onRetrySolutions={onRetrySolutions} solutions={[solucoes[0]]} />);
    const dialog = abrir();
    expect(within(dialog).getByRole("alert")).toHaveTextContent("Não foi possível carregar as soluções.");
    fireEvent.click(within(dialog).getByRole("button", { name: "Tentar novamente" }));
    expect(onRetrySolutions).toHaveBeenCalledOnce();
    // A solução local continua disponível enquanto o BFF está fora.
    expect(within(dialog).getAllByRole("link", { name: /Documentos/ }).length).toBeGreaterThan(0);
  });

  it("erro sem onRetrySolutions: sem botão de tentar de novo", () => {
    render(<Header solutionsError />);
    expect(within(abrir()).queryByRole("button", { name: "Tentar novamente" })).toBeNull();
  });

  it("carregando ou com erro, a lista vazia não diz 'Nenhuma solução encontrada'", () => {
    const { unmount } = render(<Header solutionsLoading solutions={[]} currentSolutionId="x" />);
    fireEvent.click(screen.getByRole("button", { name: "Escolher solução" }));
    expect(within(screen.getByRole("dialog", { name: "Soluções" })).queryByText("Nenhuma solução encontrada.")).toBeNull();
    unmount();
    render(<Header solutionsError solutions={[]} currentSolutionId="x" />);
    fireEvent.click(screen.getByRole("button", { name: "Escolher solução" }));
    expect(within(screen.getByRole("dialog", { name: "Soluções" })).queryByText("Nenhuma solução encontrada.")).toBeNull();
  });

  it("sem carga nem erro, a lista vazia segue dizendo 'Nenhuma solução encontrada'", () => {
    render(<Header />);
    const dialog = abrir();
    fireEvent.change(within(dialog).getByRole("textbox"), { target: { value: "zzz" } });
    expect(within(dialog).getByRole("status")).toHaveTextContent("Nenhuma solução encontrada.");
  });
});

describe("AppHeader · labels", () => {
  const ingles = {
    home: "Home · {name}",
    skipLink: "Skip to content",
    help: "Help",
    solutions: "Solutions",
    chooseSolution: "Choose solution",
    currentSolution: "Solution: {name}",
    searchSolutions: "Find solutions",
    searchSolutionsPlaceholder: "Find solutions...",
    noSolutions: "No solutions found.",
    learnMore: "Learn more",
    learnMoreAbout: "Learn more about {name} (opens in a new tab)",
    upsell: "Get to know it!",
    solutionsLoading: "Loading solutions…",
    solutionsError: "Could not load the solutions.",
    retry: "Try again",
    company: "Company",
    companies: "Companies",
    searchCompany: "Find company",
    searchCompanyPlaceholder: "Find company...",
    account: "{name}'s account",
    accountWithCompany: "{name}'s account, {company}",
  };

  it("troca os textos do header e do painel de soluções", () => {
    render(
      <Header
        labels={ingles}
        solutionsError
        companies={[{ id: "e0", name: "Main" }, { id: "e1", name: "Branch" }]}
        currentCompanyId="e0"
      />,
    );
    expect(screen.getByRole("link", { name: "Home · Docnix" })).toBeInTheDocument();
    expect(screen.getAllByRole("link")[0]).toHaveTextContent("Skip to content");
    expect(screen.getByRole("button", { name: "Help" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ragde's account, Main" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Solution: Documentos" }));
    const dialog = screen.getByRole("dialog", { name: "Solutions" });
    expect(within(dialog).getByRole("textbox", { name: "Find solutions" })).toHaveAttribute("placeholder", "Find solutions...");
    expect(within(dialog).getByRole("alert")).toHaveTextContent("Could not load the solutions.");
    expect(within(dialog).getByRole("link", { name: "Learn more about Documentos (opens in a new tab)" })).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /Ambiental/ })).toHaveTextContent("Get to know it!");
  });

  it("os textos da empresa e da conta vêm dos labels", () => {
    render(<Header labels={ingles} companies={[{ id: "e0", name: "Main" }, { id: "e1", name: "Branch" }]} currentCompanyId="e0" />);
    fireEvent.click(screen.getByRole("button", { name: "Ragde's account, Main" }));
    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Companies" })).toBeInTheDocument();
  });

  it("parcial: o que não foi trocado fica em português", () => {
    render(<Header labels={{ help: "Ajuda do portal" }} />);
    expect(screen.getByRole("button", { name: "Ajuda do portal" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Início · Docnix" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Solução: Documentos" })).toBeInTheDocument();
  });

  it("helpLabel e skipLinkLabel valem mais que labels", () => {
    render(<Header helpLabel="Socorro" skipLinkLabel="Ir ao conteúdo" labels={{ help: "Help", skipLink: "Skip" }} />);
    expect(screen.getByRole("button", { name: "Socorro" })).toBeInTheDocument();
    expect(screen.getAllByRole("link")[0]).toHaveTextContent("Ir ao conteúdo");
  });

  it("sem labels, os padrões continuam os de antes", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Início · Docnix" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ajuda" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Conta de Ragde" })).toBeInTheDocument();
  });

  it("os labels cobrem todos os textos e as funções de apoio funcionam", () => {
    expect(Object.keys(ingles).sort()).toEqual(Object.keys(appHeaderDefaultLabels).sort());
    expect(resolveAppHeaderLabels({ help: undefined }).help).toBe("Ajuda");
    expect(fillAppHeaderLabel("Oi {name}, {x}", { name: "Ana" })).toBe("Oi Ana, {x}");
  });
});

describe("AppHeader · botão da IA com estado", () => {
  const ia = (open?: boolean) => ({ label: "Pergunte a Vanessa", onClick: () => {}, open });

  it("open marca o botão com aria-expanded, aberto e fechado", () => {
    const { rerender } = render(<Header aiAction={ia(false)} />);
    const botao = () => screen.getByRole("button", { name: "Pergunte a Vanessa" });
    expect(botao()).toHaveAttribute("aria-expanded", "false");
    rerender(<Header aiAction={ia(true)} />);
    expect(botao()).toHaveAttribute("aria-expanded", "true");
  });

  it("sem open, o botão é só um gatilho: nada de aria-expanded", () => {
    render(<Header aiAction={ia(undefined)} />);
    expect(screen.getByRole("button", { name: "Pergunte a Vanessa" })).not.toHaveAttribute("aria-expanded");
  });
});
