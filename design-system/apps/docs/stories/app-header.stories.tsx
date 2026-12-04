import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { AppHeader } from "@grupoitss/prizm-ui/app-header";
import type { AppHeaderProps } from "@grupoitss/prizm-ui/app-header";
import { Button } from "@grupoitss/prizm-ui/button";
import {
  Bell,
  Bot,
  Brain,
  CircleCheckBig,
  FileText,
  Globe,
  LogOut,
  Search,
  SquareCheckBig,
  TriangleAlert,
} from "@grupoitss/prizm-ui/icons";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@grupoitss/prizm-ui/input-group";

// Rastreabilidade: o componente AppHeader no [PRIZM] Componentes e o frame de documentação (DS-102).
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28391-4918";
const FIGMA_DOC_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28605-4646";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=d8dafedd-fc4f-4236-a40d-a4dbc69ea686&version=v1";

/** Logo de exemplo: na aplicação, a arte da organização. */
const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="8" className="fill-primary" />
    <path d="M9 16.5l4.5 4.5L23 11.5" className="stroke-primary-foreground" strokeWidth="3" fill="none" />
  </svg>
);

const solucoes: AppHeaderProps["solutions"] = [
  { id: "documentos", name: "Documentos", description: "Controle de documentos com revisões, aprovações e distribuição controlada.", icon: <FileText />, href: "#documentos", learnMoreHref: "https://example.com/documentos" },
  { id: "acoes", name: "Ações", description: "Planos de ação, tarefas e acompanhamento de prazos em um só lugar.", icon: <SquareCheckBig />, href: "#acoes", learnMoreHref: "https://example.com/acoes" },
  { id: "riscos", name: "Riscos", description: "Mapeie, avalie e trate riscos com matrizes e planos de tratamento.", icon: <TriangleAlert />, href: "#riscos", learnMoreHref: "https://example.com/riscos" },
  { id: "auditorias", name: "Auditorias", description: "Programe auditorias internas e externas e trate não conformidades.", icon: <CircleCheckBig />, href: "#auditorias", learnMoreHref: "https://example.com/auditorias" },
  { id: "ambiental", name: "Ambiental", description: "Gestão ambiental, licenças e indicadores de sustentabilidade.", icon: <Globe />, href: "#ambiental", learnMoreHref: "https://example.com/ambiental", upsell: true },
  { id: "assistant", name: "Assistant", description: "Obtenha insights com o assistente de inteligência artificial.", icon: <Bot />, href: "#assistant" },
];

const empresas = [
  { id: "padrao", name: "Empresa Padrão" },
  { id: "filial-sul", name: "Filial Sul" },
  { id: "filial-norte", name: "Filial Norte" },
];

function Exemplo(props: Partial<AppHeaderProps>) {
  const [empresa, setEmpresa] = React.useState("padrao");
  return (
    <AppHeader
      logo={<Logo />}
      organizationName="Docnix"
      solutions={solucoes}
      currentSolutionId="riscos"
      aiAction={{ label: "Pergunte a Vanessa", icon: <Brain />, onClick: () => {} }}
      onHelp={() => {}}
      user={{ name: "Ragde", initials: "RG" }}
      companies={empresas}
      currentCompanyId={empresa}
      onCompanyChange={setEmpresa}
      accountMenu={
        <Button variant="ghost" size="sm" className="w-full justify-start">
          <LogOut aria-hidden="true" />
          Sair
        </Button>
      }
      {...props}
    />
  );
}

const meta: Meta<typeof AppHeader> = {
  title: "Primários/AppHeader",
  component: AppHeader,
  tags: ["autodocs", "documentado"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "O header de todas as soluções do Grupo ITSS (DS-102). Três zonas fixas: âncora (logo e seletor de solução), centro (busca opcional) e conta (ação de IA, ações do produto, ajuda e usuário com seletor de empresa).\n\n" +
          "O seletor de solução abre o **AppLauncher**: um diálogo com busca e a grade de soluções; \"Saiba mais\" é link separado e abre em nova aba. A troca de empresa fica no menu do usuário, com busca acima de 7 empresas. " +
          "O primeiro foco é o link \"Pular para o conteúdo\". Abaixo de md, a ação de IA vira só ícone, nome e empresa saem (fica o avatar) e a busca some.\n\n" +
          "É componente, não composição: o **AppShell** junta AppHeader, Sidebar e PageContainer (artigo 0107).\n\n" +
          `**Rastreabilidade:** <a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer">Componente no Figma</a> · <a href="${FIGMA_DOC_URL}" target="_blank" rel="noopener noreferrer">Documentação no Figma</a> · <a href="${CMS_URL}" target="_blank" rel="noopener noreferrer">Artigo no CMS</a>`,
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof AppHeader>;

/** Docnix: ação de IA, ajuda e seletor de empresa. */
export const Padrao: Story = {
  name: "Padrão",
  render: () => <Exemplo />,
};

/** Sem a ação de IA, como no Assistant. */
export const SemAcaoDeIA: Story = {
  name: "Sem ação de IA",
  render: () => <Exemplo aiAction={undefined} currentSolutionId="assistant" />,
};

/** Com uma empresa só: o menu do usuário não mostra o seletor. */
export const SemSeletorDeEmpresa: Story = {
  name: "Sem seletor de empresa",
  render: () => <Exemplo companies={[{ id: "padrao", name: "Empresa Padrão" }]} currentCompanyId="padrao" />,
};

/** Com busca global ao centro. */
export const ComBusca: Story = {
  name: "Com busca",
  render: () => (
    <Exemplo
      search={
        <InputGroup size="sm">
          <InputGroupAddon>
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput aria-label="Buscar no Docnix" placeholder="Buscar no Docnix" />
        </InputGroup>
      }
    />
  ),
};

/** Com uma ação do produto no encaixe `actions`, antes da ajuda. */
export const ComAcoes: Story = {
  name: "Com ações",
  render: () => (
    <Exemplo
      actions={
        <Button variant="ghost" size="icon-sm" aria-label="Notificações">
          <Bell aria-hidden="true" />
        </Button>
      }
    />
  ),
};
