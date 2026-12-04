import { cn } from "../../lib/cn";
import * as React from "react";
import { useIsMobile } from "../../hooks/use-mobile";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { ArrowUpRight, Check, ChevronDown, CircleQuestionMark, Search } from "../icons";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group";
import { Item } from "../item";
import { Popover } from "../popover";
import { Separator } from "../separator";
import { Sheet } from "../sheet";
import {
  appHeaderAccountStyles,
  appHeaderAnchorStyles,
  appHeaderCompanyStyles,
  appHeaderLogoStyles,
  appHeaderSearchStyles,
  appHeaderSkipLinkStyles,
  appHeaderStyles,
  appHeaderUserTextStyles,
  appHeaderUserTriggerStyles,
  appLauncherContentStyles,
  appLauncherGridStyles,
  appLauncherLearnMoreStyles,
  appLauncherSolutionStyles,
  appLauncherTriggerStyles,
} from "./app-header.styles";
import type { AppHeaderProps, AppLauncherProps } from "./app-header.types";

/** Acima deste número de empresas, o menu do usuário ganha a busca (D3). */
const COMPANY_SEARCH_THRESHOLD = 7;

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/**
 * AppLauncher — o painel de soluções aberto pelo seletor de solução do AppHeader (DS-102, P2).
 *
 * O gatilho tem o visual do Select sm, mas é um botão que abre um diálogo (`aria-haspopup="dialog"`):
 * trocar de solução leva a outro produto, não escolhe um valor de formulário. O painel tem busca e
 * uma grade de Item com `href`; "Saiba mais" é ação separada do cartão. Abaixo de md, abre num Sheet.
 */
function AppLauncher({
  solutions,
  currentSolutionId,
  searchPlaceholder = "Localizar soluções...",
  className,
}: AppLauncherProps) {
  const isMobile = useIsMobile();
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const current = solutions.find((s) => s.id === currentSolutionId);
  const filtered = React.useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return solutions;
    return solutions.filter((s) => normalize(`${s.name} ${s.description ?? ""}`).includes(q));
  }, [solutions, query]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery("");
  };

  const trigger = (
    <button
      type="button"
      data-slot="app-launcher-trigger"
      aria-haspopup="dialog"
      aria-label={current ? `Solução: ${current.name}` : "Escolher solução"}
      className={cn(appLauncherTriggerStyles, className)}
    >
      {current?.icon != null && (
        <span aria-hidden="true" className="inline-flex">
          {current.icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate text-left">{current?.name ?? "Soluções"}</span>
      <ChevronDown aria-hidden="true" className="text-muted-foreground" />
    </button>
  );

  const panel = (
    <div data-slot="app-launcher">
      <InputGroup size="sm">
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Localizar soluções"
          placeholder={searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </InputGroup>
      <ul aria-label="Soluções" className={appLauncherGridStyles}>
        {filtered.map((s) => (
          <li key={s.id} data-slot="app-launcher-solution" className={appLauncherSolutionStyles}>
            <Item
              href={s.href}
              wrap
              aria-current={s.id === currentSolutionId ? "page" : undefined}
              media={s.icon}
              title={
                <span className="inline-flex items-center gap-2">
                  {s.name}
                  {s.upsell && <Badge variant="default" size="sm">Quero conhecer!</Badge>}
                </span>
              }
              description={s.description}
            />
            {/* "Saiba mais" fica fora do cartão (link dentro de link não vale), embaixo da descrição. */}
            {s.learnMoreHref != null && (
              <Button variant="link" size="sm" asChild className={appLauncherLearnMoreStyles}>
                <a
                  href={s.learnMoreHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Saiba mais sobre ${s.name} (abre em nova aba)`}
                >
                  Saiba mais
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
          </li>
        ))}
      </ul>
      {filtered.length === 0 && (
        <p role="status" className="mt-4 text-sm text-muted-foreground">
          Nenhuma solução encontrada.
        </p>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <Sheet side="left" open={open} onOpenChange={onOpenChange} trigger={trigger} title="Soluções" body={panel} />
    );
  }

  return (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      trigger={trigger}
      content={panel}
      align="start"
      size="auto"
      padding="none"
      className={appLauncherContentStyles}
      contentProps={{ "aria-label": "Soluções" }}
    />
  );
}

/**
 * AppHeader — o header de todas as soluções do Grupo ITSS (DS-102, decisões de 04/12/2026).
 *
 * Três zonas fixas: âncora (logo e seletor de solução), centro (busca opcional) e conta (ação de IA,
 * ações do produto, ajuda e usuário com seletor de empresa). Componente, não composição: o AppShell
 * é que junta AppHeader, Sidebar e PageContainer. Primeiro foco: o link "Pular para o conteúdo".
 */
function AppHeader({
  logo,
  organizationName,
  logoHref = "/",
  solutions,
  currentSolutionId,
  search,
  aiAction,
  actions,
  onHelp,
  helpLabel = "Ajuda",
  user,
  companies,
  currentCompanyId,
  onCompanyChange,
  accountMenu,
  skipLinkHref = "#conteudo",
  skipLinkLabel = "Pular para o conteúdo",
  className,
  ...props
}: AppHeaderProps) {
  const [companyQuery, setCompanyQuery] = React.useState("");
  const [accountOpen, setAccountOpen] = React.useState(false);
  const hasCompanies = (companies?.length ?? 0) > 1;
  const currentCompany = companies?.find((c) => c.id === currentCompanyId);
  const filteredCompanies = React.useMemo(() => {
    const q = normalize(companyQuery.trim());
    return (companies ?? []).filter((c) => !q || normalize(c.name).includes(q));
  }, [companies, companyQuery]);

  const accountLabel = currentCompany ? `Conta de ${user.name}, ${currentCompany.name}` : `Conta de ${user.name}`;

  return (
    <header data-slot="app-header" className={cn(appHeaderStyles, className)} {...props}>
      <a href={skipLinkHref} data-slot="app-header-skip-link" className={appHeaderSkipLinkStyles}>
        {skipLinkLabel}
      </a>

      <div data-slot="app-header-anchor" className={appHeaderAnchorStyles}>
        <a href={logoHref} aria-label={`Início · ${organizationName}`} className={appHeaderLogoStyles}>
          {logo}
        </a>
        <AppLauncher solutions={solutions} currentSolutionId={currentSolutionId} />
      </div>

      {search != null && (
        <div data-slot="app-header-search" className={appHeaderSearchStyles}>
          {search}
        </div>
      )}

      <div data-slot="app-header-account" className={appHeaderAccountStyles}>
        {aiAction && (
          <Button variant="outline" size="sm" onClick={aiAction.onClick} aria-label={aiAction.label}>
            {aiAction.icon}
            {/* P1: abaixo de md, fica só o ícone; o nome acessível continua no aria-label. */}
            <span className="hidden md:inline">{aiAction.label}</span>
          </Button>
        )}
        {actions != null && (
          <div data-slot="app-header-actions" className="flex items-center gap-2">
            {actions}
          </div>
        )}
        {onHelp && (
          <Button variant="ghost" size="icon-sm" onClick={onHelp} aria-label={helpLabel}>
            <CircleQuestionMark aria-hidden="true" />
          </Button>
        )}
        <Separator orientation="vertical" className="h-5" />
        <Popover
          open={accountOpen}
          onOpenChange={(next) => {
            setAccountOpen(next);
            if (!next) setCompanyQuery("");
          }}
          align="end"
          size="md"
          padding="none"
          contentProps={{ "aria-label": accountLabel }}
          trigger={
            <button type="button" data-slot="app-header-user" aria-label={accountLabel} aria-haspopup="dialog" className={appHeaderUserTriggerStyles}>
              {/* P1: abaixo de md, nome e empresa saem e fica o avatar. */}
              <span aria-hidden="true" className={appHeaderUserTextStyles}>
                <span className="truncate">{user.name}</span>
                {currentCompany && (
                  <span className={appHeaderCompanyStyles}>
                    {currentCompany.name}
                    <ChevronDown />
                  </span>
                )}
              </span>
              <Avatar size="md" src={user.avatarSrc} alt="" fallback={user.initials} />
            </button>
          }
          content={
            <div data-slot="app-header-account-menu" className="flex flex-col gap-2 p-2">
              {hasCompanies && (
                <div className="flex flex-col gap-2">
                  <p className="px-2 pt-1 text-xs font-medium text-muted-foreground">Empresa</p>
                  {(companies?.length ?? 0) > COMPANY_SEARCH_THRESHOLD && (
                    <InputGroup size="sm">
                      <InputGroupAddon>
                        <Search aria-hidden="true" />
                      </InputGroupAddon>
                      <InputGroupInput
                        aria-label="Localizar empresa"
                        placeholder="Localizar empresa..."
                        value={companyQuery}
                        onChange={(e) => setCompanyQuery(e.target.value)}
                      />
                    </InputGroup>
                  )}
                  <ul aria-label="Empresas" className="flex max-h-64 flex-col gap-1 overflow-y-auto">
                    {filteredCompanies.map((c) => {
                      const selected = c.id === currentCompanyId;
                      return (
                        <li key={c.id} className="list-none">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-between"
                            aria-current={selected ? "true" : undefined}
                            onClick={() => {
                              onCompanyChange?.(c.id);
                              setAccountOpen(false);
                            }}
                          >
                            <span className="truncate">{c.name}</span>
                            {selected && <Check aria-hidden="true" />}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              {accountMenu != null && (
                <>
                  {hasCompanies && <Separator />}
                  {accountMenu}
                </>
              )}
            </div>
          }
        />
      </div>
    </header>
  );
}

export { AppHeader, AppLauncher };
