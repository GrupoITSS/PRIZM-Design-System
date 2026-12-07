import type * as React from "react";
import type { AppHeaderLabels } from "./app-header.labels";

export type { AppHeaderLabels } from "./app-header.labels";

/** Uma solução do AppLauncher (o seletor de solução do AppHeader). */
export interface AppHeaderSolution {
  /** Identificador único. O da solução atual vai em `currentSolutionId`. */
  id: string;
  /** Nome da solução, como aparece no gatilho e no AppLauncher. */
  name: string;
  /** Uma frase sobre a solução, no cartão do AppLauncher. */
  description?: string;
  /** Ícone da solução (arte de marca, 16px no gatilho e 24px no cartão). */
  icon?: React.ReactNode;
  /** Endereço da solução. O cartão inteiro é o link. */
  href: string;
  /** Página "Saiba mais" da solução. Abre em nova aba. */
  learnMoreHref?: string;
  /** Solução ainda não contratada: o cartão ganha o selo "Quero conhecer!". */
  upsell?: boolean;
}

/** Uma empresa do seletor de empresa, no menu do usuário. */
export interface AppHeaderCompany {
  id: string;
  name: string;
}

/** Quem está usando a solução. */
export interface AppHeaderUser {
  /** Nome exibido ao lado do avatar. */
  name: string;
  /** Foto. Sem ela, o avatar mostra `initials`. */
  avatarSrc?: string;
  /** Iniciais para o avatar sem foto. */
  initials: string;
}

/** A ação de IA do header ("Pergunte a Vanessa"). */
export interface AppHeaderAiAction {
  label: string;
  /** Ícone da IA (arte de marca). */
  icon?: React.ReactNode;
  onClick: () => void;
  /**
   * O painel da IA (o chat) está aberto. Marca o botão com `aria-expanded` e o fundo de aberto,
   * para quem usa o botão para abrir e fechar. Sem isso, o botão é só um gatilho.
   */
  open?: boolean;
}

/**
 * Props do `AppHeader`: o header de todas as soluções do Grupo ITSS.
 *
 * ```tsx
 * <AppHeader
 *   logo={<LogoDocnix />}
 *   organizationName="Docnix"
 *   solutions={solucoes}
 *   currentSolutionId="riscos"
 *   aiAction={{ label: "Pergunte a Vanessa", icon: <IconeVanessa />, onClick: abrirVanessa }}
 *   onHelp={abrirAjuda}
 *   user={{ name: "Ragde", initials: "RG", avatarSrc }}
 *   companies={empresas}
 *   currentCompanyId="padrao"
 *   onCompanyChange={trocarEmpresa}
 * />
 * ```
 */
export interface AppHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Logo da organização (arte de marca, 32×32). Vira o link para o início. */
  logo: React.ReactNode;
  /** Nome da organização, para o nome acessível do logo ("Início · Docnix"). */
  organizationName: string;
  /** Endereço do início. @default "/" */
  logoHref?: string;
  /** Soluções do AppLauncher. */
  solutions: AppHeaderSolution[];
  /**
   * As soluções ainda estão carregando: o painel mostra "Carregando soluções…" acima da lista.
   * `solutions` pode ter só a solução local enquanto isso.
   */
  solutionsLoading?: boolean;
  /**
   * A carga das soluções falhou: o painel mostra o aviso e, com `onRetrySolutions`, o botão de
   * tentar de novo, acima da lista (que fica com o que `solutions` tiver, como a solução local).
   */
  solutionsError?: boolean;
  /** Chamado pelo "Tentar novamente" do painel, junto com `solutionsError`. */
  onRetrySolutions?: () => void;
  /** Solução em uso: aparece no gatilho e com `aria-current` no AppLauncher. */
  currentSolutionId: string;
  /** Busca global, ao centro (por exemplo, um InputGroup sm). Some abaixo de md. */
  search?: React.ReactNode;
  /** Ação de IA, o único botão com destaque do header (outline sm). */
  aiAction?: AppHeaderAiAction;
  /** Ações do produto, antes da ajuda: Buttons ghost icon-sm com `aria-label`. */
  actions?: React.ReactNode;
  /** Abre a ajuda. Sem isso, o botão de ajuda não aparece. */
  onHelp?: () => void;
  /** Nome acessível do botão de ajuda. Atalho de `labels.help`. @default "Ajuda" */
  helpLabel?: string;
  /**
   * Quem está usando. Sem `user` (portal público, visitante sem login), o header não mostra o
   * avatar nem o menu da conta; `companies` e `accountMenu` não se aplicam.
   */
  user?: AppHeaderUser;
  /** Conteúdo no fim do header, depois do usuário: por exemplo, o link "Entrar" do visitante. */
  trailingSlot?: React.ReactNode;
  /** Empresas que a pessoa pode usar. Com duas ou mais, o menu do usuário ganha o seletor. */
  companies?: AppHeaderCompany[];
  /** Empresa em uso. */
  currentCompanyId?: string;
  /** Troca de empresa. */
  onCompanyChange?: (companyId: string) => void;
  /** Conteúdo extra no fim do menu do usuário (perfil, sair). */
  accountMenu?: React.ReactNode;
  /** Destino do link "Pular para o conteúdo": o `id` do `<main>`. @default "#conteudo" */
  skipLinkHref?: string;
  /** Texto do link de pular. Atalho de `labels.skipLink`. @default "Pular para o conteúdo" */
  skipLinkLabel?: string;
  /**
   * Textos do header e do painel de soluções (parcial). Troque o que precisar, por exemplo para
   * inglês ou espanhol; o resto fica em português. `helpLabel` e `skipLinkLabel` valem mais que
   * `labels.help` e `labels.skipLink`.
   */
  labels?: Partial<AppHeaderLabels>;
}

/** Props do `AppLauncher`, o painel de soluções aberto pelo seletor de solução. */
export interface AppLauncherProps {
  solutions: AppHeaderSolution[];
  currentSolutionId: string;
  /** Texto do campo de busca. Atalho de `labels.searchSolutionsPlaceholder`. @default "Localizar soluções..." */
  searchPlaceholder?: string;
  /** Carregando: mostra o aviso acima da lista. */
  loading?: boolean;
  /** Falhou: mostra o aviso e, com `onRetry`, o botão de tentar de novo. */
  error?: boolean;
  /** Chamado pelo "Tentar novamente". */
  onRetry?: () => void;
  /** Textos do painel (parcial). */
  labels?: Partial<AppHeaderLabels>;
  /** Classe adicional do gatilho. */
  className?: string;
}
