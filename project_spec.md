# Especificação do Projeto: Plataforma SaaS de Agentes de IA

## 1. Visão Geral (Core Requirements)
SaaS Multi-tenant para empresas criarem Agentes de IA para **Atendimento, Suporte e Vendas**.
- **Modelo de Negócio:** Assinatura por organização (Teams), limites de agentes/msgs.
- **Público:** Empresas que precisam de automação mas sem conhecimento técnico ("No-code").

## 2. Funcionalidades Chave

### A. Criação de Agente (O "Cérebro")
- **Customização:**
  - Papel (Role), Instruções (System Prompt), Tom de voz.
  - Few-shot examples (Exemplos de interação).
  - Restrições de resposta.
- **Multi-Model Support:** Usuário escolhe entre OpenAI (ex: GPT-4o) ou Google Gemini.
- **Tools (Ações):**
  - **Pré-prontas:** Busca na Knowledge Base, Checar Horário.
  - **Customizadas:** Cliente cadastra uma API (URL, Headers, JSON Body) e a IA aprende a chamar (ex: "Consultar pedido no meu ERP").
- **API do Próprio Agente**: para uso em sites de terceiros, com api-key.

### B. Base de Conhecimento (RAG Híbrido)
- **Fontes de Dados:**
  1. **Documentos:** Upload de PDF/TXT/DOCX. (deixar pronto para v2)
  2. **URLs:** Scraping de sites do cliente. (deixar pronto para v2)
  3. **Catálogo de Produtos:** Cadastro estruturado (Nome, Descrição, Preço, Pagamento) para o agente atuar como vendedor preciso.
  4. **Paragrafo**: Input com informação em texto puro.
- **Processamento:** Ingestão assíncrona (Upload -> Fila -> Embed -> Vector DB).

### C. Inbox Unificado (Atendimento Humano)
- **Painel de Chat:** Ver conversas em tempo real (ou near-realtime).
- **Human Handoff:**
  - Detecção automática de frustração ou solicitação de humano.
  - Botão de "Pausar Agente" e assumir a conversa manual.
- **Canais (Omnichannel):**
  - WhatsApp, Instagram, Messenger (via Meta APIs ou Gateways).
  - E-commerce (Shopify, Mercado Livre).

### D. Analytics e Observabilidade
- **Dashboard de Negócio:**
  - Volume de atendimentos, conversões (vendas), % de resolução.
  - Análise de Sentimento das conversas.
- **Logs:** Histórico completo para auditoria.

## 3. Stack Tecnológica Confirmada (A "Enxuta")

| Camada | Tecnologia | Detalhes de Implementação |
| :--- | :--- | :--- |
| **Linguagem** | **TypeScript** | Todo o projeto, do frontend ao worker. |
| **Frontend/App** | **Next.js (App Router)** | Dashboard, Inbox, Configurações. |
| **AI Engine** | **Vercel AI SDK (Core)** | Uso de `generateText` com `tools` dinâmicas e `maxSteps` (substituindo LangGraph). |
| **Orquestração** | **Inngest** | Gerencia as filas de mensagens, ingestão de arquivos e retries. Dá o trace visual. |
| **Banco de Dados** | **Postgres (Docker)** | Guardará dados relacionais (Users, Agents) E vetoriais (pgvector). |
| **Auth** | **Better Auth** | Autenticação moderna e segura para Next.js, em Email & Password. |
| **ORM** | **Drizzle** | Schema definition e queries type-safe. |
| **E-mail** | **Resend** | Para enviar e-mails de boas-vindas, recuperação de senha, etc. |
| **Gerenciamento de estados** | **TanStack React Query** | Para gerenciar estados do React de forma eficiente. |
| **Validação de dados** | **Zod** | Validação de dados em tempo de desenvolvimento e produção. |
| **Permissões** | **Role Based Access Control (RBAC)** | Permissões para membros e dono. |
| **Deployment** | **VPS (Docker)** | Monorepo deployado via Docker Compose (App + Worker + DB). |

## 4. Estrutura do Monorepo
```
/apps
  /web       -> Dashboard Next.js (Admin do cliente + Inbox).
  /worker    -> Servidor Node.js rodando Inngest (Processa AI pesado).
/packages
  /db        -> Schemas do Drizzle e conexão Postgres.
  /ai        -> Lógica do Vercel AI SDK, Prompts e Tools comuns.
  /ui        -> Componentes Shadcn/UI compartilhados.
```

## 5. Fluxo de Decisão (Critical Path)
**Desafio:** Como o agente usa ferramentas customizadas pelo usuário?
**Solução:**
- O usuário define a ferramenta no UI (Nome: "CheckOrderStatus", URL: "api.loja.com/orders").
- No runtime (dentro do Worker), você converte essa definição do banco em uma "Tool" formatada para o Vercel AI SDK na hora da chamada.

## 6. Detalhes Adicionais (Billing & Features)

### Modelo de Cobrança (Billing)
- **Sistema de Créditos:** Consumo baseado em tokens (Modelo mais caro = mais créditos).
- **Limites do Plano:**
  - Número máximo de Agentes ativos.
  - Número máximo de Bases de Conhecimento.
  - Limite de mensagens/mês.

### Integrações (Channels)
- **Foco Inicial:** Evolution API (Localhost) para WhatsApp.
- **Arquitetura Plugável:** Interface padrão (`ChannelAdapter`) para facilitar a adição futura de Telegram, Messenger, Instagram.

### Ações Customizadas (Actions SDK)
- **UX Inspirada:** Interface visual simples (similar ao QuickChat.ai) onde o usuário define:
  - *Nome da Ação* (ex: "StatusEntrega").
  - *Endpoint API* (URL, Método, Headers).
  - *Input necessário* (O que a IA deve perguntar ao usuário antes de chamar? ex: "Número do Pedido").
- **Backend:** O sistema gera dinamicamente a definição da ferramenta para o Vercel AI SDK no momento da execução.

### Gestão de Conhecimento (Knowledge Base)
- **Tipos de Dados:**
  - **Parágrafo/Texto Puro:** Para infos rápidas (ex: "Política de Troca").
  - **Produto:** Estrutura rígida (Nome, Descrição, Preço, Pagamento, FAQs).
  - **Docs/URL:** (Planejado para V2, mas já arquitetado).
- **Organização:** Sistema de pastas para agrupar conteúdos e vincular facilmente a diferentes Agentes.

### Design System & Personalização
- **Paleta de Cores:** Emerald (Principal) to Cyan (Acento) - Gradientes modernos. Não sei se é melhor o gray ou zinc para o background (com dark mode).
- **Personalidade do Agente:**
  - Substituir "Tom de Voz" por **Personalidades Pré-definidas**: Clássico (Equilibrado), Inteligente, Empático, Amigável, Formal.
- **Controle de Respostas:**
  - Tópicos Permitidos vs Bloqueados (Safety layer).
  - Frases de Bloqueio.
  - Mensagem de Fallback personalizada (quando transfere para humano).
