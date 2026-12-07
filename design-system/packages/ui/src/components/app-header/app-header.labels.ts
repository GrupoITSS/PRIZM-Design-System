/**
 * Textos do AppHeader e do AppLauncher, em português. A prop `labels` troca qualquer um (parcial),
 * para o produto traduzir ou ajustar. Onde há `{name}` ou `{company}`, o componente põe o valor.
 */
export interface AppHeaderLabels {
  /** Nome do link do logo. `{name}` é o `organizationName`. */
  home: string;
  /** Link de pular para o conteúdo. */
  skipLink: string;
  /** Nome do botão de ajuda. */
  help: string;
  /** Título do painel de soluções e texto do gatilho quando a solução atual não está na lista. */
  solutions: string;
  /** Nome do gatilho quando não há solução atual. */
  chooseSolution: string;
  /** Nome do gatilho com solução atual. `{name}` é o nome dela. */
  currentSolution: string;
  /** Nome do campo de busca do painel de soluções. */
  searchSolutions: string;
  /** Placeholder do campo de busca do painel de soluções. */
  searchSolutionsPlaceholder: string;
  /** Busca sem resultado no painel de soluções. */
  noSolutions: string;
  /** Texto do link "Saiba mais" de cada solução. */
  learnMore: string;
  /** Nome acessível do "Saiba mais". `{name}` é o nome da solução. */
  learnMoreAbout: string;
  /** Selo das soluções ainda não contratadas. */
  upsell: string;
  /** Aviso do painel de soluções enquanto carrega (`solutionsLoading`). */
  solutionsLoading: string;
  /** Aviso do painel de soluções quando a carga falha (`solutionsError`). */
  solutionsError: string;
  /** Botão de tentar de novo, junto com `solutionsError`. */
  retry: string;
  /** Título da lista de empresas no menu do usuário. */
  company: string;
  /** Nome da lista de empresas. */
  companies: string;
  /** Nome do campo de busca de empresa. */
  searchCompany: string;
  /** Placeholder do campo de busca de empresa. */
  searchCompanyPlaceholder: string;
  /** Nome do botão da conta, sem empresa. `{name}` é o nome da pessoa. */
  account: string;
  /** Nome do botão da conta, com empresa. `{name}` e `{company}`. */
  accountWithCompany: string;
}

export const appHeaderDefaultLabels: AppHeaderLabels = {
  home: "Início · {name}",
  skipLink: "Pular para o conteúdo",
  help: "Ajuda",
  solutions: "Soluções",
  chooseSolution: "Escolher solução",
  currentSolution: "Solução: {name}",
  searchSolutions: "Localizar soluções",
  searchSolutionsPlaceholder: "Localizar soluções...",
  noSolutions: "Nenhuma solução encontrada.",
  learnMore: "Saiba mais",
  learnMoreAbout: "Saiba mais sobre {name} (abre em nova aba)",
  upsell: "Quero conhecer!",
  solutionsLoading: "Carregando soluções…",
  solutionsError: "Não foi possível carregar as soluções.",
  retry: "Tentar novamente",
  company: "Empresa",
  companies: "Empresas",
  searchCompany: "Localizar empresa",
  searchCompanyPlaceholder: "Localizar empresa...",
  account: "Conta de {name}",
  accountWithCompany: "Conta de {name}, {company}",
};

/** Os padrões, com o que o produto trocou por cima. Um valor `undefined` mantém o padrão. */
export function resolveAppHeaderLabels(labels?: Partial<AppHeaderLabels>): AppHeaderLabels {
  const resolved = { ...appHeaderDefaultLabels };
  if (labels) {
    for (const key of Object.keys(labels) as (keyof AppHeaderLabels)[]) {
      const value = labels[key];
      if (value !== undefined) resolved[key] = value;
    }
  }
  return resolved;
}

/** Troca `{chave}` pelo valor, no texto de um label. */
export function fillAppHeaderLabel(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
