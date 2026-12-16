/**
 * PRIZM AppHeader — tokens do [PRIZM] Design Tokens_Core (DS-102, 04/12/2026).
 *
 * Altura em `header-height` (48px no PAS, Docnix e Tchello; 44px no AFIPE; 56px no Digitrol).
 * Padding esquerdo `spacing/2`: o centro do logo (32px) fica a 24px da borda, na coluna dos
 * ícones da sidebar recolhida (`--sidebar-width-icon` 3rem com `p-2`). Direita em `spacing/4`.
 */
export const appHeaderStyles =
  "relative z-20 flex h-(--prizm-header-height) w-full shrink-0 items-center justify-between gap-2 border-b border-border md:gap-4 bg-background pr-4 pl-2 text-foreground";

/** Âncora: logo e seletor de solução. Espaço de 8px abaixo de md, 16px acima. */
export const appHeaderAnchorStyles = "flex min-w-0 items-center gap-2 md:gap-4";

/** Busca ao centro; some abaixo de md (P1). */
export const appHeaderSearchStyles = "hidden min-w-0 max-w-sm flex-1 md:block";

/** Conta: ação de IA, ações do produto, ajuda, separador e usuário. */
export const appHeaderAccountStyles = "flex shrink-0 items-center gap-2 md:gap-4";

/** Logo: link para o início, 32×32, com o anel de foco do Button. */
export const appHeaderLogoStyles =
  "inline-flex size-control-height-sm shrink-0 items-center justify-center overflow-hidden rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset [&_svg]:size-full [&_img]:size-full";

/**
 * Link "Pular para o conteúdo" (P3, WCAG 2.4.1): fora da tela até receber foco.
 */
export const appHeaderSkipLinkStyles =
  "sr-only rounded-md bg-background px-3 py-2 text-label-sm text-foreground focus:not-sr-only focus:absolute focus:top-1 focus:left-2 focus:z-50 focus:ring-[3px] focus:ring-ring";

/** Gatilho do AppLauncher: Button com o visual do Select sm (DS-102, P2). */
export const appLauncherTriggerStyles =
  "inline-flex h-control-height-sm w-48 min-w-28 shrink items-center gap-2 rounded-md border border-input bg-input-background px-3 text-body-xs text-foreground shadow-xs outline-none transition-[color,box-shadow] hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset aria-expanded:ring-[3px] aria-expanded:ring-ring [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

/** Painel do AppLauncher: até 672px, limitado à tela. */
export const appLauncherContentStyles =
  "w-[42rem] max-w-[calc(var(--radix-popover-content-available-width)-1rem)] p-4";

/** Grade das soluções: duas colunas a partir de sm. */
export const appLauncherGridStyles = "mt-4 grid max-h-[32rem] grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2";

/** Cada solução: o cartão (Item com href) e, embaixo, o "Saiba mais" separado. */
export const appLauncherSolutionStyles = "flex list-none flex-col";

/** "Saiba mais": alinhado ao texto do cartão (depois da mídia), sem altura própria de botão. */
export const appLauncherLearnMoreStyles = "-mt-2 h-auto self-start py-1 pl-14";

/** Usuário: nome e empresa ao lado do avatar; abaixo de md fica só o avatar (P1). */
export const appHeaderUserTriggerStyles =
  "inline-flex min-w-0 items-center gap-2 rounded-md text-right outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ring-offset";

export const appHeaderUserTextStyles = "hidden min-w-0 flex-col items-end text-body-xs leading-4 md:flex";

export const appHeaderCompanyStyles = "inline-flex items-center gap-1 font-medium [&_svg]:size-3 [&_svg]:text-muted-foreground";

/** Aviso de carga ou de erro do painel de soluções, acima da lista. */
export const appLauncherStatusStyles = "mt-4 flex items-center gap-2 text-body-sm text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0";

/** Erro do painel de soluções: `destructive-strong`, como o texto de erro dos campos. */
export const appLauncherErrorStyles = "text-destructive-strong";

/** Botão da IA aberto (`aiAction.open`): o fundo de hover fica fixo enquanto o painel está aberto. */
export const appHeaderAiOpenStyles = "aria-expanded:bg-accent aria-expanded:text-accent-foreground";
