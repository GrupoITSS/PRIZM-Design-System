import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Badge } from "@grupoitss/prizm-ui/badge";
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
