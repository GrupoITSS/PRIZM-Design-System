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
import { Spinner } from "../spinner";
import { fillAppHeaderLabel, resolveAppHeaderLabels } from "./app-header.labels";
import {
  appHeaderAccountStyles,
  appHeaderAiOpenStyles,
  appHeaderAnchorStyles,
  appHeaderCompanyStyles,
  appHeaderLogoStyles,
  appHeaderSearchStyles,
  appHeaderSkipLinkStyles,
  appHeaderStyles,
  appHeaderUserTextStyles,
  appHeaderUserTriggerStyles,
  appLauncherContentStyles,
  appLauncherErrorStyles,
  appLauncherGridStyles,
  appLauncherLearnMoreStyles,
  appLauncherSolutionStyles,
  appLauncherStatusStyles,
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
  searchPlaceholder,
  loading = false,
  error = false,
  onRetry,
  labels: labelsProp,
  className,
}: AppLauncherProps) {
  const labels = resolveAppHeaderLabels(labelsProp);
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
      aria-label={
        current ? fillAppHeaderLabel(labels.currentSolution, { name: current.name }) : labels.chooseSolution
      }
      className={cn(appLauncherTriggerStyles, className)}
    >
      {current?.icon != null && (
        <span aria-hidden="true" className="inline-flex">
          {current.icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate text-left">{current?.name ?? labels.solutions}</span>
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
          aria-label={labels.searchSolutions}
          placeholder={searchPlaceholder ?? labels.searchSolutionsPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </InputGroup>
      {loading && (
        <div data-slot="app-launcher-status" className={appLauncherStatusStyles}>
          <Spinner size="sm" aria-hidden="true" />
          <span role="status">{labels.solutionsLoading}</span>
        </div>
      )}
      {!loading && error && (
        <div data-slot="app-launcher-error" className={appLauncherStatusStyles}>
          <span role="alert" className={appLauncherErrorStyles}>
            {labels.solutionsError}
          </span>
          {onRetry && (
            <Button variant="link" size="sm" className="h-auto px-0" onClick={onRetry}>
              {labels.retry}
            </Button>
          )}
        </div>
      )}
      <ul aria-label={labels.solutions} className={appLauncherGridStyles}>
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
                  {s.upsell && <Badge variant="default" size="sm">{labels.upsell}</Badge>}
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
                  aria-label={fillAppHeaderLabel(labels.learnMoreAbout, { name: s.name })}
                >
                  {labels.learnMore}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
          </li>
        ))}
      </ul>
      {filtered.length === 0 && !loading && !error && (
        <p role="status" className="mt-4 text-sm text-muted-foreground">
          {labels.noSolutions}
        </p>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <Sheet side="left" open={open} onOpenChange={onOpenChange} trigger={trigger} title={labels.solutions} body={panel} />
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
      contentProps={{ "aria-label": labels.solutions }}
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
  solutionsLoading,
  solutionsError,
  onRetrySolutions,
  currentSolutionId,
  search,
  aiAction,
  actions,
  onHelp,
  helpLabel,
  user,
  trailingSlot,
  companies,
  currentCompanyId,
  onCompanyChange,
  accountMenu,
  skipLinkHref = "#conteudo",
  skipLinkLabel,
  labels: labelsProp,
  className,
  ...props
}: AppHeaderProps) {
  const labels = resolveAppHeaderLabels(labelsProp);
  const [companyQuery, setCompanyQuery] = React.useState("");
  const [accountOpen, setAccountOpen] = React.useState(false);
  const hasCompanies = (companies?.length ?? 0) > 1;
  const currentCompany = companies?.find((c) => c.id === currentCompanyId);
  const filteredCompanies = React.useMemo(() => {
    const q = normalize(companyQuery.trim());
    return (companies ?? []).filter((c) => !q || normalize(c.name).includes(q));
  }, [companies, companyQuery]);

  const accountLabel = user
    ? currentCompany
      ? fillAppHeaderLabel(labels.accountWithCompany, { name: user.name, company: currentCompany.name })
      : fillAppHeaderLabel(labels.account, { name: user.name })
    : undefined;
  const hasLeading = Boolean(aiAction) || actions != null || Boolean(onHelp);

  return (
    <header data-slot="app-header" className={cn(appHeaderStyles, className)} {...props}>
      <a href={skipLinkHref} data-slot="app-header-skip-link" className={appHeaderSkipLinkStyles}>
        {skipLinkLabel ?? labels.skipLink}
      </a>

      <div data-slot="app-header-anchor" className={appHeaderAnchorStyles}>
        <a href={logoHref} aria-label={fillAppHeaderLabel(labels.home, { name: organizationName })} className={appHeaderLogoStyles}>
          {logo}
        </a>
        <AppLauncher
          solutions={solutions}
          currentSolutionId={currentSolutionId}
          loading={solutionsLoading}
          error={solutionsError}
          onRetry={onRetrySolutions}
          labels={labelsProp}
        />
      </div>

      {search != null && (
        <div data-slot="app-header-search" className={appHeaderSearchStyles}>
          {search}
        </div>
      )}

      <div data-slot="app-header-account" className={appHeaderAccountStyles}>
        {aiAction && (
          <Button
            variant="outline"
            size="sm"
            onClick={aiAction.onClick}
            aria-label={aiAction.label}
            aria-expanded={aiAction.open}
            className={aiAction.open === undefined ? undefined : appHeaderAiOpenStyles}
          >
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
          <Button variant="ghost" size="icon-sm" onClick={onHelp} aria-label={helpLabel ?? labels.help}>
            <CircleQuestionMark aria-hidden="true" />
          </Button>
        )}
        {(user || (trailingSlot != null && hasLeading)) && <Separator orientation="vertical" className="h-5" />}
        {user && (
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
                  <p className="px-2 pt-1 text-xs font-medium text-muted-foreground">{labels.company}</p>
                  {(companies?.length ?? 0) > COMPANY_SEARCH_THRESHOLD && (
                    <InputGroup size="sm">
                      <InputGroupAddon>
                        <Search aria-hidden="true" />
                      </InputGroupAddon>
                      <InputGroupInput
                        aria-label={labels.searchCompany}
                        placeholder={labels.searchCompanyPlaceholder}
                        value={companyQuery}
                        onChange={(e) => setCompanyQuery(e.target.value)}
                      />
                    </InputGroup>
                  )}
                  <ul aria-label={labels.companies} className="flex max-h-64 flex-col gap-1 overflow-y-auto">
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
        )}
        {trailingSlot != null && (
          <div data-slot="app-header-trailing" className="flex items-center gap-2">
            {trailingSlot}
          </div>
        )}
      </div>
    </header>
  );
}

export { AppHeader, AppLauncher };
