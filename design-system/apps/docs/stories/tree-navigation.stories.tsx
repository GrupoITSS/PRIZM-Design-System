import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@grupoitss/prizm-ui/alert-dialog";
import { Badge } from "@grupoitss/prizm-ui/badge";
import { Button } from "@grupoitss/prizm-ui/button";
import { ButtonGroup } from "@grupoitss/prizm-ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@grupoitss/prizm-ui/dropdown-menu";
import { Empty } from "@grupoitss/prizm-ui/empty";
import {
  BookOpen,
  ChevronDown,
  EllipsisVertical,
  FileText,
  Folder,
  FolderSearch,
  Layers,
  Link,
  Pencil,
  Plus,
  Search,
  Settings,
  Tag,
  Trash2,
} from "@grupoitss/prizm-ui/icons";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@grupoitss/prizm-ui/input-group";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@grupoitss/prizm-ui/sidebar";
import { Tree, TreeItem, TreeItemAction } from "@grupoitss/prizm-ui/tree";
import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";

// Rastreabilidade: a composição no Figma, o artigo 0129 e a referência do CMS no Redesign Docnix.
const FIGMA_REF_URL = "https://www.figma.com/design/fdV47vgUG4481ptSHnGT6n?node-id=1165-27680";
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28426-6023";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=d77d4c60-f35d-49db-9bba-f31b143598d8&version=v1";
const TREE_CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=815a339b-2860-48ef-9bb3-9a430d63b21c&version=v1";

/**
 * Moldura das telas: a Sidebar e o header são `fixed`. O `transform` faz a moldura conter os
 * elementos fixos, e a tela cabe dentro da página Docs, sem iframe próprio. O `-m-6` tira a margem
 * da moldura do Storybook.
 */
const MOLDURA = "relative -m-6 h-[600px] overflow-hidden pt-12 [transform:translateZ(0)]";

type No = {
  id: string;
  nome: string;
  tipo: "pasta" | "artigo";
  rascunho?: boolean;
  filhos?: No[];
};

const ARVORE: No[] = [
  {
    id: "manual",
    nome: "Manual de uso",
    tipo: "pasta",
    filhos: [
      {
        id: "primeiros-passos",
        nome: "Primeiros passos",
        tipo: "pasta",
        filhos: [
          { id: "por-que", nome: "Por que escolher o Docnix?", tipo: "artigo", rascunho: true },
          { id: "acesso", nome: "Acesso", tipo: "artigo" },
        ],
      },
      {
        id: "documentos",
        nome: "Documentos (Maxdoc)",
        tipo: "pasta",
        filhos: [
          {
            id: "administracao",
            nome: "Administração",
            tipo: "pasta",
            filhos: [
              { id: "parametros", nome: "Parâmetros", tipo: "artigo" },
              { id: "cadastros", nome: "Cadastros administrativos", tipo: "artigo" },
            ],
          },
          { id: "graficos", nome: "Gráficos e relatórios", tipo: "artigo" },
          { id: "informacao-mantida", nome: "Informação mantida (documentos)", tipo: "artigo" },
        ],
      },
      {
        id: "treinamento",
        nome: "Treinamento (T&D)",
        tipo: "pasta",
        filhos: [
          { id: "profissional", nome: "Profissional", tipo: "artigo" },
          { id: "avaliacao", nome: "Avaliação", tipo: "artigo" },
        ],
      },
    ],
  },
];

/** Busca por nome, sem diferenciar maiúsculas e acentos. */
const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Mantém os itens que batem com a busca e as pastas que levam até eles. */
function filtrar(nos: No[], busca: string): No[] {
  const termo = normalizar(busca.trim());
  if (!termo) return nos;
  return nos.flatMap((no) => {
    const bate = normalizar(no.nome).includes(termo);
    const filhos = no.filhos ? filtrar(no.filhos, busca) : [];
    if (bate) return [no];
    return filhos.length ? [{ ...no, filhos }] : [];
  });
}

const pastas = (nos: No[]): string[] =>
  nos.flatMap((no) => (no.tipo === "pasta" ? [no.id, ...pastas(no.filhos ?? [])] : []));

function remover(nos: No[], id: string): No[] {
  return nos
    .filter((no) => no.id !== id)
    .map((no) => (no.filhos ? { ...no, filhos: remover(no.filhos, id) } : no));
}

function encontrar(nos: No[], id?: string): No | undefined {
  for (const no of nos) {
    if (no.id === id) return no;
    const achado = encontrar(no.filhos ?? [], id);
    if (achado) return achado;
  }
  return undefined;
}

/**
 * Ações da linha, com `TreeItemAction` (fora do Tab). O "⋮" é o `menu`: Shift+F10 o abre, e por
 * isso ele também traz "Nova subpasta" e "Novo artigo" (decisão de acessibilidade 3 do Tree).
 */
function Acoes({ no, onExcluir }: { no: No; onExcluir: (no: No) => void }) {
  const pasta = no.tipo === "pasta";
  return (
    <>
      {pasta ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <TreeItemAction aria-label={`Criar em ${no.nome}`}>
              <Plus aria-hidden="true" />
            </TreeItemAction>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start">
            <DropdownMenuItem>
              <Folder aria-hidden="true" />
              Nova subpasta
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText aria-hidden="true" />
              Novo artigo
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <TreeItemAction menu aria-label={`Mais opções de ${no.nome}`}>
            <EllipsisVertical aria-hidden="true" />
          </TreeItemAction>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start">
          {pasta ? (
            <>
              <DropdownMenuItem>
                <Folder aria-hidden="true" />
                Nova subpasta
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FileText aria-hidden="true" />
                Novo artigo
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          ) : null}
          <DropdownMenuItem>
            <Pencil aria-hidden="true" />
            Renomear
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link aria-hidden="true" />
            Copiar link
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => onExcluir(no)}>
            <Trash2 aria-hidden="true" />
            {pasta ? "Excluir pasta" : "Excluir artigo"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

function Itens({ nos, onExcluir }: { nos: No[]; onExcluir: (no: No) => void }) {
  return nos.map((no) => (
    <TreeItem
      key={no.id}
      id={no.id}
      label={no.nome}
      folder={no.tipo === "pasta"}
      badge={
        no.rascunho ? (
          <Badge variant="default" size="sm">
            Rascunho
          </Badge>
        ) : undefined
      }
      actions={<Acoes no={no} onExcluir={onExcluir} />}
    >
      {no.filhos?.length ? <Itens nos={no.filhos} onExcluir={onExcluir} /> : null}
    </TreeItem>
  ));
}

type TreeNavigationProps = {
  arvoreInicial?: No[];
  buscaInicial?: string;
  excluirInicial?: string;
  criandoInicial?: boolean;
};

/**
 * TreeNavigation: busca, "Adicionar pasta" e o `Tree`, com vazio e sem resultado. É a composição
 * que organiza a coluna lateral de conteúdo (painel do Portal do Conhecimento, coluna lateral do
 * PageContainer). Antes se chamava Menu de pastas e usava as peças da Sidebar (DS-96, 01/12/2026).
 */
function TreeNavigation({
  arvoreInicial = ARVORE,
  buscaInicial = "",
  excluirInicial,
  criandoInicial = false,
}: TreeNavigationProps) {
  const [arvore, setArvore] = React.useState(arvoreInicial);
  const [busca, setBusca] = React.useState(buscaInicial);
  const [ativo, setAtivo] = React.useState<string | null>("acesso");
  const [abertas, setAbertas] = React.useState<string[]>(["manual", "primeiros-passos"]);
  const [criando, setCriando] = React.useState(criandoInicial);
  const [excluindo, setExcluindo] = React.useState<No | undefined>(() =>
    encontrar(arvoreInicial, excluirInicial),
  );
  // Guarda o id para devolver o foco depois que o diálogo fecha e `excluindo` já foi limpo.
  const ultimoExcluidoRef = React.useRef(excluindo?.id);
  const painelRef = React.useRef<HTMLElement>(null);

  const visiveis = filtrar(arvore, busca);
  const buscando = busca.trim() !== "";
  const onExcluir = (no: No) => {
    ultimoExcluidoRef.current = no.id;
    setExcluindo(no);
  };

  return (
    <aside
      ref={painelRef}
      aria-label="Pastas e artigos"
      className="flex w-[328px] shrink-0 flex-col gap-2 border-r bg-background p-2"
    >
      <h2 className="px-2 pt-1 text-xs font-medium text-muted-foreground">Pastas e artigos</h2>
      <InputGroup size="sm">
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Pesquisar por nome"
          placeholder="Pesquisar por nome"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
      </InputGroup>
      <ButtonGroup className="w-full" aria-label="Criar pasta ou artigo">
        <Button variant="outline" size="sm" className="flex-1" onClick={() => setCriando(true)}>
          <Plus aria-hidden="true" />
          Adicionar pasta
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon-sm" aria-label="Mais opções de criação">
              <ChevronDown aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <FileText aria-hidden="true" />
              Novo artigo
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>

      {arvore.length === 0 && !criando ? (
        <Empty appearance="plain" icon={<Folder aria-hidden="true" />} description="Suas pastas e artigos serão exibidos aqui." />
      ) : visiveis.length === 0 && !criando ? (
        <Empty
          appearance="plain"
          icon={<FolderSearch aria-hidden="true" />}
          title="Nenhum resultado"
          description="Não foi possível encontrar conteúdos com esse nome."
        />
      ) : (
        <Tree
          aria-label="Pastas e artigos"
          className="overflow-y-auto"
          selected={ativo}
          onSelect={(id) => {
            if (encontrar(arvore, id)?.tipo === "artigo") setAtivo(id);
          }}
          // Com busca, as pastas abrem para mostrar onde está o resultado.
          expanded={buscando ? pastas(visiveis) : abertas}
          onExpandedChange={(ids) => {
            if (!buscando) setAbertas(ids);
          }}
        >
          <Itens nos={visiveis} onExcluir={onExcluir} />
          {criando ? (
            <TreeItem
              id="nova-pasta"
              label=""
              folder
              editing
              onRename={(nome) => {
                const id = `pasta-${arvore.length}`;
                setArvore((atual) => [...atual, { id, nome, tipo: "pasta", filhos: [] }]);
                setCriando(false);
                // O campo some: o foco vai para a linha nova, sem cair no body.
                requestAnimationFrame(() =>
                  painelRef.current?.querySelector<HTMLElement>(`[role="treeitem"][data-id="${id}"]`)?.focus(),
                );
              }}
              onCancelEdit={() => {
                setCriando(false);
                requestAnimationFrame(() => painelRef.current?.querySelector<HTMLElement>("button")?.focus());
              }}
            />
          ) : null}
        </Tree>
      )}

      <AlertDialog open={excluindo !== undefined} onOpenChange={(aberto) => !aberto && setExcluindo(undefined)}>
        <AlertDialogContent
          onCloseAutoFocus={(evento) => {
            // O diálogo abre de um item de menu, que já saiu da tela: sem isto, o foco cai no body.
            // Volta para a linha do item; se ele foi excluído, para a busca.
            evento.preventDefault();
            const painel = painelRef.current;
            const id = ultimoExcluidoRef.current ?? "";
            const alvo =
              painel?.querySelector<HTMLElement>(`[role="treeitem"][data-id="${CSS.escape(id)}"]`) ??
              painel?.querySelector<HTMLElement>("input");
            alvo?.focus();
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {excluindo?.tipo === "pasta"
                ? `Deseja excluir a pasta "${excluindo.nome}"?`
                : `Deseja excluir o artigo "${excluindo?.nome}"?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {excluindo?.tipo === "pasta"
                ? "Ao confirmar, a pasta e tudo o que está nela (subpastas e artigos) serão excluídos. Esta ação não pode ser desfeita."
                : "Ao confirmar, o artigo será excluído com todo o seu conteúdo. Esta ação não pode ser desfeita."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                variant="destructive"
                onClick={() => {
                  if (excluindo) setArvore((atual) => remover(atual, excluindo.id));
                }}
              >
                Sim, excluir
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </aside>
  );
}

/** Tela do Portal do Conhecimento: Sidebar recolhida e a TreeNavigation ao lado. */
function Portal(props: TreeNavigationProps) {
  return (
    <div className={MOLDURA}>
      <SidebarProvider headerHeight="3rem" defaultOpen={false}>
        <header className="fixed inset-x-0 top-0 z-20 flex h-12 items-center gap-2 border-b bg-background px-4 text-sm font-medium">
          <SidebarTrigger className="md:hidden" />
          Portal do Conhecimento
        </header>
        <Sidebar>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Docnix Workspace">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <Layers aria-hidden="true" className="size-4" />
                  </span>
                  <span className="truncate font-semibold">Docnix Workspace</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                {[
                  { nome: "Artigos", icone: BookOpen, ativo: true },
                  { nome: "Gerenciar tags", icone: Tag },
                  { nome: "Gerenciamento", icone: Settings },
                ].map(({ nome, icone: Icone, ativo }) => (
                  <SidebarMenuItem key={nome}>
                    <SidebarMenuButton asChild isActive={ativo} tooltip={nome}>
                      <a href={`#${nome.toLowerCase()}`}>
                        <Icone aria-hidden="true" />
                        <span>{nome}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="h-[calc(100svh-3rem)] flex-row">
          <TreeNavigation {...props} />
          <div className="flex-1 p-6 text-sm text-muted-foreground">Conteúdo do artigo.</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

const meta: Meta<typeof TreeNavigation> = {
  title: "Compositions/TreeNavigation",
  component: TreeNavigation,
  tags: ["autodocs", "documentado"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Composição da coluna lateral de conteúdo: busca, \"Adicionar pasta\" e o [Tree](" +
          TREE_CMS_URL +
          "), com vazio e sem resultado. O exemplo é o painel de pastas e artigos do Portal do Conhecimento, ao lado da Sidebar recolhida. Antes se chamava Menu de pastas e usava as peças da Sidebar; em 01/12/2026 (DS-96) passou a usar o `Tree`.\n\n" +
          "- A árvore segue o padrão tree do WAI-ARIA: uma parada de Tab, setas, Home, End e primeira letra.\n" +
          '- "+" (Nova subpasta, Novo artigo) e "⋮" (Renomear, Copiar link, Excluir) aparecem em hover, foco e no item escolhido. Pelo teclado, Shift+F10 abre o "⋮", que também traz as opções de criar.\n' +
          "- A busca filtra por nome, sem diferenciar maiúsculas e acentos, e abre as pastas que levam ao resultado.\n" +
          '- "Adicionar pasta" cria a linha já com o campo do nome: Enter salva, Esc cancela.\n' +
          "- Excluir pede confirmação num AlertDialog, e o foco volta para a linha.\n\n" +
          `[Composição no Figma](${FIGMA_URL}) · [Artigo no CMS](${CMS_URL}) · [Referência no Redesign Docnix](${FIGMA_REF_URL}).`,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** A árvore no Portal do Conhecimento, com o artigo "Acesso" aberto. */
export const Padrao: Story = {
  name: "Padrão",
  render: () => <Portal />,
};

/** Sem pastas: o Empty no lugar da árvore. */
export const Vazio: Story = {
  render: () => <Portal arvoreInicial={[]} />,
};

/** Busca com resultado: as pastas que levam até ele ficam abertas. */
export const Busca: Story = {
  render: () => <Portal buscaInicial="parametros" />,
};

/** Busca sem resultado. */
export const SemResultado: Story = {
  name: "Sem resultado",
  render: () => <Portal buscaInicial="orçamento" />,
};

/** "Adicionar pasta": a linha nova entra já com o campo do nome. */
export const NovaPasta: Story = {
  name: "Nova pasta",
  render: () => <Portal criandoInicial />,
};

/** Confirmar a exclusão de uma pasta: avisa que as subpastas e os artigos vão junto. */
export const ExcluirPasta: Story = {
  name: "Excluir pasta",
  // Abre o AlertDialog ao carregar: na página Docs, ele cobriria a página inteira.
  tags: ["!autodocs"],
  render: () => <Portal excluirInicial="primeiros-passos" />,
};
