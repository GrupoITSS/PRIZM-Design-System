import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Badge } from "@grupoitss/prizm-ui/badge";
import { Button } from "@grupoitss/prizm-ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@grupoitss/prizm-ui/dropdown-menu";
import { EllipsisVertical, FileText, Folder, Link, Pencil, Plus, Trash2 } from "@grupoitss/prizm-ui/icons";
import { Tree, TreeItem, TreeItemAction } from "@grupoitss/prizm-ui/tree";

// Rastreabilidade: o set Tree / Item no [PRIZM] Componentes e o frame de documentação (DS-96).
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28411-3646";
const FIGMA_DOC_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28414-4917";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=815a339b-2860-48ef-9bb3-9a430d63b21c&version=v1";

const meta: Meta<typeof Tree> = {
  title: "Primários/Tree",
  component: Tree,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "Árvore de pastas e itens no padrão tree do WAI-ARIA (DS-96). Uma parada de Tab; setas andam entre as linhas, direita abre a pasta, esquerda fecha ou volta ao pai, Home e End, primeira letra, Enter ou Espaço escolhem.\n\n" +
          "As ações (`TreeItemAction`) ficam fora do Tab e aparecem em hover, foco e no item escolhido; Shift+F10 abre a ação marcada com `menu`. " +
          "Busca e \"adicionar\" não são do Tree: são da composição **TreeNavigation** (artigo 0129).\n\n" +
          `**Rastreabilidade:** <a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer">Componente no Figma</a> · <a href="${FIGMA_DOC_URL}" target="_blank" rel="noopener noreferrer">Documentação no Figma</a> · <a href="${CMS_URL}" target="_blank" rel="noopener noreferrer">Artigo no CMS</a> · <a href="https://www.w3.org/WAI/ARIA/apg/patterns/treeview/" target="_blank" rel="noopener noreferrer">Padrão tree do APG</a>`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Tree>;

/** Pastas e itens; o caminho do item escolhido aberto. */
export const Padrao: Story = {
  name: "Padrão",
  render: () => (
    <Tree aria-label="Pastas e artigos" defaultExpanded={["manual", "primeiros"]} defaultSelected="acesso">
      <TreeItem id="manual" label="Manual de uso">
        <TreeItem id="primeiros" label="Primeiros passos">
          <TreeItem id="porque" label="Por que escolher o Docnix?" />
          <TreeItem id="acesso" label="Acesso" />
        </TreeItem>
        <TreeItem id="documentos" label="Documentos">
          <TreeItem id="parametros" label="Parâmetros" />
        </TreeItem>
        <TreeItem id="registros" label="Registros">
          <TreeItem id="graficos" label="Gráficos" />
        </TreeItem>
      </TreeItem>
      <TreeItem id="treinamento" label="Treinamento">
        <TreeItem id="avaliacao" label="Avaliação" />
      </TreeItem>
    </Tree>
  ),
};

function Acoes({ nome, pasta }: { nome: string; pasta?: boolean }) {
  return (
    <>
      {pasta ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <TreeItemAction aria-label={`Criar em ${nome}`}>
              <Plus aria-hidden="true" />
            </TreeItemAction>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start">
            <DropdownMenuItem>
              <Folder aria-hidden="true" /> Nova subpasta
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText aria-hidden="true" /> Novo artigo
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <TreeItemAction menu aria-label={`Mais opções de ${nome}`}>
            <EllipsisVertical aria-hidden="true" />
          </TreeItemAction>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start">
          {pasta ? (
            <DropdownMenuItem>
              <Plus aria-hidden="true" /> Criar
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuItem>
            <Pencil aria-hidden="true" /> Renomear
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link aria-hidden="true" /> Copiar link
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2 aria-hidden="true" /> Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

/**
 * Ações e selo: "+" e "⋮" aparecem em hover, foco e no item escolhido. Pelo teclado, Shift+F10
 * abre o "⋮", que também traz "Criar" (decisão de acessibilidade 3, 01/12/2026).
 */
export const AcoesESelo: Story = {
  name: "Ações e selo",
  render: () => (
    <Tree aria-label="Pastas e artigos" defaultExpanded={["contratos"]} defaultSelected="servicos">
      <TreeItem id="contratos" label="Contratos" actions={<Acoes nome="Contratos" pasta />}>
        <TreeItem
          id="servicos"
          label="Contrato de serviços"
          badge={
            <Badge variant="default" size="sm">
              Rascunho
            </Badge>
          }
          actions={<Acoes nome="Contrato de serviços" />}
        />
        <TreeItem id="fornecimento" label="Contrato de fornecimento" actions={<Acoes nome="Contrato de fornecimento" />} />
      </TreeItem>
      <TreeItem id="politicas" label="Políticas" folder actions={<Acoes nome="Políticas" pasta />} />
    </Tree>
  ),
};

/** Linha nova: a pasta entra já com o campo do nome. Enter salva, Esc cancela. */
export const LinhaNova: Story = {
  name: "Linha nova",
  render: function LinhaNovaStory() {
    const [pastas, setPastas] = React.useState(["Contratos", "Políticas"]);
    const [criando, setCriando] = React.useState(true);
    return (
      <Tree aria-label="Pastas">
        {pastas.map((nome) => (
          <TreeItem key={nome} id={nome} label={nome} folder />
        ))}
        {criando ? (
          <TreeItem
            id="nova"
            label=""
            folder
            editing
            onRename={(nome) => {
              setPastas((p) => [...p, nome]);
              setCriando(false);
            }}
            onCancelEdit={() => setCriando(false)}
          />
        ) : null}
      </Tree>
    );
  },
};

/**
 * Árvore do portal. `description` põe uma segunda linha (o código do artigo), `tooltip` a dica do
 * Prizm na linha, `highlight` realça o trecho da busca (sem diferenciar maiúscula nem acento) e
 * `scrollToSelected` rola até o artigo aberto.
 */
export const Portal: Story = {
  name: "Portal: busca, código e dica",
  render: function Render() {
    const [busca, setBusca] = React.useState("acesso");
    return (
      <div className="flex w-80 flex-col gap-3">
        <input
          aria-label="Buscar"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="h-8 rounded-md border border-input px-2 text-sm"
        />
        <div className="h-64 overflow-auto">
          <Tree
            aria-label="Artigos"
            highlight={busca}
            scrollToSelected
            defaultExpanded={["manual", "primeiros"]}
            defaultSelected="acesso"
          >
            <TreeItem id="manual" label="Manual de uso">
              <TreeItem id="primeiros" label="Primeiros passos">
                {["Por que escolher o Docnix?", "Instalação", "Configuração", "Permissões", "Perfis"].map(
                  (nome, i) => (
                    <TreeItem
                      key={nome}
                      id={`p${i}`}
                      label={nome}
                      description={<span className="font-mono">ART-00{i + 10}</span>}
                      tooltip={`${nome} · ART-00${i + 10}`}
                    />
                  ),
                )}
                <TreeItem
                  id="acesso"
                  label="Acesso ao sistema"
                  description={<span className="font-mono">ART-0042</span>}
                  tooltip="Acesso ao sistema · ART-0042"
                />
              </TreeItem>
            </TreeItem>
          </Tree>
        </div>
      </div>
    );
  },
};

/**
 * Carga sob demanda. `onExpand` avisa a pasta que abriu; enquanto os filhos não chegam, o item fica
 * com `loading` ("Carregando…"). Se a carga falha, `error` e `onRetry` mostram a mensagem e o botão
 * de tentar de novo. "Arquivos" falha na primeira vez.
 */
export const CargaSobDemanda: Story = {
  name: "Carga sob demanda",
  render: function Render() {
    const [filhos, setFilhos] = React.useState<Record<string, string[]>>({});
    const [carregando, setCarregando] = React.useState<string[]>([]);
    const [erros, setErros] = React.useState<Record<string, string>>({});
    const tentativasRef = React.useRef<Record<string, number>>({});

    const carregar = (id: string) => {
      if (filhos[id]) return;
      tentativasRef.current[id] = (tentativasRef.current[id] ?? 0) + 1;
      setErros((e) => ({ ...e, [id]: "" }));
      setCarregando((c) => [...c, id]);
      window.setTimeout(() => {
        setCarregando((c) => c.filter((x) => x !== id));
        if (id === "arquivos" && tentativasRef.current[id] === 1) {
          setErros((e) => ({ ...e, [id]: "Não foi possível carregar." }));
          return;
        }
        setFilhos((f) => ({ ...f, [id]: [`${id}-1`, `${id}-2`] }));
      }, 1200);
    };

    return (
      <Tree aria-label="Pastas" onExpand={carregar}>
        {[
          { id: "documentos", label: "Documentos" },
          { id: "arquivos", label: "Arquivos" },
        ].map((pasta) => (
          <TreeItem
            key={pasta.id}
            id={pasta.id}
            label={pasta.label}
            folder
            loading={carregando.includes(pasta.id)}
            error={erros[pasta.id] || undefined}
            onRetry={() => carregar(pasta.id)}
          >
            {filhos[pasta.id]?.map((filho, i) => (
              <TreeItem key={filho} id={filho} label={`${pasta.label} ${i + 1}`} />
            ))}
          </TreeItem>
        ))}
      </Tree>
    );
  },
};

/**
 * Criar e renomear. As linhas de criação são `TreeItem` com `editing` e `label=""`, com o ícone
 * do tipo (pasta, artigo, smart link). Num item que existe, `editing` abre o campo com o nome
 * selecionado: Enter salva, Esc ou sair sem mudar cancela.
 */
export const CriarERenomear: Story = {
  name: "Criar e renomear",
  render: function Render() {
    const [itens, setItens] = React.useState([{ id: "manual", label: "Manual de uso", tipo: "pasta" }]);
    const [criando, setCriando] = React.useState<null | "pasta" | "artigo" | "link">(null);
    const [renomeando, setRenomeando] = React.useState<string | null>(null);
    const icone = { pasta: <Folder />, artigo: <FileText />, link: <Link /> };
    return (
      <div className="flex w-72 flex-col gap-3">
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setCriando("pasta")}>
            Pasta
          </Button>
          <Button size="sm" variant="outline" onClick={() => setCriando("artigo")}>
            Artigo
          </Button>
          <Button size="sm" variant="outline" onClick={() => setCriando("link")}>
            Smart link
          </Button>
        </div>
        <Tree aria-label="Conteúdo">
          {itens.map((item) => (
            <TreeItem
              key={item.id}
              id={item.id}
              label={item.label}
              icon={icone[item.tipo as keyof typeof icone]}
              folder={item.tipo === "pasta"}
              editing={renomeando === item.id}
              onRename={(nome) => {
                setItens((l) => l.map((x) => (x.id === item.id ? { ...x, label: nome } : x)));
                setRenomeando(null);
              }}
              onCancelEdit={() => setRenomeando(null)}
              actions={
                <TreeItemAction aria-label={`Renomear ${item.label}`} onClick={() => setRenomeando(item.id)}>
                  <Pencil />
                </TreeItemAction>
              }
            />
          ))}
          {criando ? (
            <TreeItem
              id="nova"
              label=""
              icon={icone[criando]}
              folder={criando === "pasta"}
              editing
              onRename={(nome) => {
                setItens((l) => [...l, { id: `${criando}-${l.length}`, label: nome, tipo: criando }]);
                setCriando(null);
              }}
              onCancelEdit={() => setCriando(null)}
            />
          ) : null}
        </Tree>
      </div>
    );
  },
};

/**
 * Renomear com extensão fixa. Com `editSuffix`, o campo mostra só o nome e o texto fixo (a
 * extensão) aparece logo depois, fora do valor: `onRename` recebe só o que foi digitado, e o
 * leitor de tela lê a extensão junto com o campo. Em `label`, passe só o nome enquanto edita.
 */
export const RenomearComExtensaoFixa: Story = {
  name: "Renomear com extensão fixa",
  render: function Render() {
    const [arquivos, setArquivos] = React.useState([
      { id: "manual", nome: "manual", extensao: ".pdf" },
      { id: "planilha", nome: "planilha de custos", extensao: ".xlsx" },
    ]);
    const [renomeando, setRenomeando] = React.useState<string | null>(null);
    return (
      <div className="w-80">
        <Tree aria-label="Arquivos">
          {arquivos.map((arquivo) => (
            <TreeItem
              key={arquivo.id}
              id={arquivo.id}
              label={renomeando === arquivo.id ? arquivo.nome : `${arquivo.nome}${arquivo.extensao}`}
              icon={<FileText />}
              editing={renomeando === arquivo.id}
              editSuffix={arquivo.extensao}
              onRename={(nome) => {
                setArquivos((l) => l.map((x) => (x.id === arquivo.id ? { ...x, nome } : x)));
                setRenomeando(null);
              }}
              onCancelEdit={() => setRenomeando(null)}
              actions={
                <TreeItemAction
                  aria-label={`Renomear ${arquivo.nome}${arquivo.extensao}`}
                  onClick={() => setRenomeando(arquivo.id)}
                >
                  <Pencil />
                </TreeItemAction>
              }
            />
          ))}
        </Tree>
      </div>
    );
  },
};

type No = { id: string; label: string; pasta?: boolean; filhos?: No[] };

/** Tira o nó da árvore e devolve [árvore sem ele, nó]. */
function tirar(nos: No[], id: string): [No[], No | null] {
  let achado: No | null = null;
  const resto = nos.flatMap((n) => {
    if (n.id === id) {
      achado = n;
      return [];
    }
    if (!n.filhos) return [n];
    const [filhos, a] = tirar(n.filhos, id);
    if (a) achado = a;
    return [{ ...n, filhos }];
  });
  return [resto, achado];
}

/** Põe o nó antes, depois ou dentro do destino (`null` é a raiz). */
function por(nos: No[], no: No, alvo: string | null, posicao: "before" | "after" | "inside"): No[] {
  if (alvo === null) return [...nos, no];
  return nos.flatMap((n) => {
    if (n.id === alvo) {
      if (posicao === "before") return [no, n];
      if (posicao === "after") return [n, no];
      return [{ ...n, filhos: [...(n.filhos ?? []), no] }];
    }
    return n.filhos ? [{ ...n, filhos: por(n.filhos, no, alvo, posicao) }] : [n];
  });
}

function Nos({ nos }: { nos: No[] }) {
  return nos.map((n) => (
    <TreeItem key={n.id} id={n.id} label={n.label} folder={n.pasta} draggable={n.id !== "fixo"}>
      {n.filhos?.length ? <Nos nos={n.filhos} /> : null}
    </TreeItem>
  ));
}

/**
 * Arrastar e soltar. Com `onMove`, as linhas se arrastam: perto da borda de cima solta antes, da de
 * baixo depois, e no meio de uma pasta, dentro (a pasta fechada abre sozinha). Destino inválido
 * (dentro de si mesma ou de um descendente, ou recusado por `canDrop`) fica em `destructive`.
 * "Mover para a raiz" aparece no fim enquanto se arrasta. Pelo teclado: Ctrl+X no item, Ctrl+V no
 * destino, Esc cancela. Aqui, "Política (fixa)" não se move (`draggable={false}`) e artigos não
 * recebem filhos (`canDrop`).
 */
export const ArrastarESoltar: Story = {
  name: "Arrastar e soltar",
  render: function Render() {
    const [nos, setNos] = React.useState<No[]>([
      {
        id: "manual",
        label: "Manual de uso",
        pasta: true,
        filhos: [
          { id: "acesso", label: "Acesso" },
          { id: "perfis", label: "Perfis" },
        ],
      },
      { id: "contratos", label: "Contratos", pasta: true, filhos: [{ id: "c1", label: "Contrato 2026" }] },
      { id: "ata", label: "Ata de reunião" },
      { id: "fixo", label: "Política (fixa)" },
    ]);
    const pastas = new Set(["manual", "contratos"]);
    return (
      <div className="w-72">
        <Tree
          aria-label="Conteúdo"
          defaultExpanded={["manual"]}
          canDrop={(m) => m.position !== "inside" || m.targetId === null || pastas.has(m.targetId)}
          onMove={({ id, targetId, position }) =>
            setNos((atual) => {
              const [sem, no] = tirar(atual, id);
              return no ? por(sem, no, targetId, position) : atual;
            })
          }
        >
          <Nos nos={nos} />
        </Tree>
      </div>
    );
  },
};
