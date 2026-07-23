# 📋 Form System Web

> Aplicação web para criação, publicação e coleta de respostas de formulários dinâmicos.

[![Licença: Apache 2.0](https://img.shields.io/badge/Licen%C3%A7a-Apache%202.0-blue.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

---

## 📑 Sumário

- [📖 Sobre o Projeto](#-sobre-o-projeto)
- [✨ Funcionalidades](#-funcionalidades)
- [🗂️ Modelo de Dados](#️-modelo-de-dados)
- [🔐 Autenticação e Sessão](#-autenticação-e-sessão)
- [🧱 Stack Tecnológica](#-stack-tecnológica)
- [📁 Estrutura de Pastas](#-estrutura-de-pastas)
- [⚙️ Pré-requisitos](#️-pré-requisitos)
- [🚀 Instalação e Configuração](#-instalação-e-configuração)
- [📜 Scripts Disponíveis](#-scripts-disponíveis)
- [🐳 Deploy com Docker](#-deploy-com-docker)
- [🤝 Contribuindo](#-contribuindo)
- [📄 Licença](#-licença)

---

## 📖 Sobre o Projeto

**Form System Web** é a aplicação frontend de um sistema de criação e gerenciamento de formulários dinâmicos, similar em propósito a ferramentas como Google Forms ou Typeform. Ela permite que um usuário autenticado crie formulários organizados em **seções** e **campos** de diferentes tipos, configure regras de publicação (janela de disponibilidade, limite de respostas, exigência de autenticação, etc.), compartilhe o formulário publicado através de um link público e acompanhe as respostas recebidas em um painel (dashboard) com opção de exportação.

Este repositório contém **apenas a camada web (frontend)**, construída com [Next.js](https://nextjs.org/) (App Router) e React. A aplicação não possui banco de dados próprio: todo o estado de negócio (usuários, formulários, seções, campos, publicações e respostas) é obtido e persistido através de chamadas HTTP a uma **API externa**, cujo endereço é configurado pela variável de ambiente `API_URL`. A seção [Modelo de Dados](#️-modelo-de-dados) descreve as entidades manipuladas pela aplicação, inferidas a partir dos contratos de API definidos em [`src/types`](src/types) e [`src/api`](src/api).

Principais capacidades do sistema:

- Criação e edição de formulários com múltiplas seções e campos reordenáveis (drag and drop).
- Publicação de formulários com regras de acesso e expiração.
- Coleta de respostas de forma autenticada ou anônima.
- Painel de respostas (submissions) com detalhamento e exportação.
- Conta de usuário com autenticação em duas etapas (2FA) e e-mail de recuperação.

---

## ✨ Funcionalidades

- 🔑 **Autenticação completa** — cadastro, login, recuperação e redefinição de senha, verificação em duas etapas (TOTP) e login social.
- 🧩 **Construtor de formulários** — criação de seções e campos com reordenação via drag and drop (`@dnd-kit`), clonagem e mesclagem de seções.
- 📝 **Múltiplos tipos de campo** — texto simples, texto longo, múltipla escolha, caixa de seleção, data, hora e data/hora, organizados por categorias.
- 🖼️ **Upload de imagens** — anexação de imagens a seções e a campos individuais, com preview na edição, no preview e na tela de resposta.
- 🌐 **Publicação configurável** — link público com hash único, data de início/expiração, limite máximo de respostas, resposta anônima ou exigindo autenticação, resposta única por usuário e permissão de edição da resposta enviada.
- 👀 **Preview do formulário** — visualização do formulário como o respondente o verá antes da publicação.
- 📊 **Dashboard de respostas** — listagem paginada de submissões, detalhamento de cada resposta e exportação dos dados.
- ⭐ **Gestão de formulários** — busca, favoritos, listagem paginada e ordenação dos formulários do usuário.
- 👤 **Conta e segurança** — configuração de e-mail de recuperação e ativação/desativação de autenticação em duas etapas com códigos de backup.

---

## 🗂️ Modelo de Dados

Ainda que o banco de dados em si viva na API externa, o frontend define contratos fortemente tipados (`src/types`) para cada entidade consumida. O diagrama abaixo resume as principais entidades e seus relacionamentos:

```mermaid
erDiagram
    ACCOUNT ||--o{ FORM : "possui"
    FORM ||--o{ SECTION : "contém"
    SECTION ||--o{ FIELD : "contém"
    FIELD ||--o{ FIELD_OPTION : "possui (múltipla escolha/checkbox)"
    FIELD }o--|| FIELD_TYPE : "é do tipo"
    FIELD_TYPE }o--|| FIELD_CATEGORY : "pertence a"
    FORM ||--o| PUBLICATION : "é publicado como"
    PUBLICATION ||--o{ SUBMISSION : "recebe"
    SUBMISSION ||--o{ SUBMISSION_ANSWER : "contém"
    FIELD ||--o{ SUBMISSION_ANSWER : "é respondido em"

    ACCOUNT {
        string email
        string recovery_email
        bool is_2fa_enabled
    }
    FORM {
        int id
        int user_id
        string title
        string description
        bool is_favorite
    }
    SECTION {
        int id
        int form_id
        string title
        string description
        int order
    }
    FIELD {
        int id
        int section_id
        int category_id
        int type_id
        string label
        bool required
        int order
    }
    FIELD_OPTION {
        int id
        int field_id
        string label
        string value
    }
    PUBLICATION {
        int id
        int form_id
        string hash
        bool allow_anonymous
        bool is_active
        date expires_at
        int max_responses
    }
    SUBMISSION {
        int id
        int form_id
        int respondent_id
        date submitted_at
    }
    SUBMISSION_ANSWER {
        int id
        int field_id
        string value
    }
```

### Entidades principais

| Entidade | Descrição | Referência de tipos |
| --- | --- | --- |
| **Form** | Formulário criado por um usuário; guarda título, descrição e se está marcado como favorito. | [`src/types/form.d.ts`](src/types/form.d.ts) |
| **Section** | Agrupador ordenável de campos dentro de um formulário. | [`src/types/section.d.ts`](src/types/section.d.ts) |
| **Field** | Campo de resposta pertencente a uma seção, com tipo, categoria, obrigatoriedade e ordem. | [`src/types/field.d.ts`](src/types/field.d.ts) |
| **FieldOption** | Opção de resposta de campos do tipo múltipla escolha/checkbox. | [`src/types/section.d.ts`](src/types/section.d.ts) |
| **Publication** | Configuração de publicação pública de um formulário (hash, prazo, limite de respostas, autenticação). | [`src/types/publication.d.ts`](src/types/publication.d.ts) |
| **Submission** | Resposta enviada por um respondente, com suas respectivas respostas por campo. | [`src/types/submission.d.ts`](src/types/submission.d.ts) |
| **Account** | Configurações de conta do usuário: e-mail de recuperação e autenticação em duas etapas. | [`src/types/account.d.ts`](src/types/account.d.ts) |

### Tipos de campo suportados

Os campos são organizados por **categoria** (`FieldCategory`) e **tipo** (`FieldType`), obtidos dinamicamente da API (`src/api/field/getCategories.ts`). Os componentes de renderização em [`src/components`](src/components) cobrem:

- `SimpleTextField` — texto curto
- `LongTextField` — texto longo
- `MultipleChoiceField` — múltipla escolha
- `CheckboxField` — caixa de seleção
- `DateField` — data
- `TimeField` — hora
- `DateTimeField` — data e hora

---

## 🔐 Autenticação e Sessão

- A sessão é mantida via **cookies httpOnly** (access token + refresh token), definidos pela API e repassados pelo cliente HTTP (`src/api/http-client.ts`).
- Requisições autenticadas recebem o header `Authorization: Bearer <access_token>`; em caso de resposta `401`, o cliente HTTP tenta renovar os tokens automaticamente (`refreshTokens`) antes de repetir a chamada original.
- É suportada **autenticação em duas etapas (2FA)** baseada em TOTP, com QR Code de configuração e códigos de backup (`src/api/account`).
- Formulários publicados podem exigir autenticação do respondente ou aceitar respostas anônimas, conforme a configuração de `Publication`.

---

## 🧱 Stack Tecnológica

| Camada | Tecnologias |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/) |
| Linguagem | [TypeScript](https://www.typescriptlang.org/) |
| Estilo/UI | [Tailwind CSS 4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [shadcn](https://ui.shadcn.com/), [lucide-react](https://lucide.dev/) |
| Formulários | [react-hook-form](https://react-hook-form.com/), [zod](https://zod.dev/), [@hookform/resolvers](https://github.com/react-hook-form/resolvers) |
| Interação | [@dnd-kit](https://dndkit.com/) (drag and drop de seções/campos) |
| Feedback de UI | [sonner](https://sonner.emilkowal.ski/) (toasts) |
| Qualidade de código | [ESLint](https://eslint.org/), [Prettier](https://prettier.io/) (+ `prettier-plugin-tailwindcss`) |
| Empacotamento/Deploy | [Docker](https://www.docker.com/) (build multi-stage, saída `standalone`) |

---

## 📁 Estrutura de Pastas

```text
src/
├── api/          # Chamadas HTTP à API externa, organizadas por domínio (auth, form, section, field, ...)
├── app/          # Rotas Next.js (App Router): páginas, layouts e estados de loading/erro
├── components/   # Componentes de UI reutilizáveis e campos de formulário
├── contexts/     # React Contexts (ex.: título do formulário em edição)
├── features/     # Componentes de tela agrupados por funcionalidade (home, form, dashboard, login, ...)
├── hooks/        # Hooks customizados (auto-save, debounce, sessão, etc.)
├── lib/          # Utilitários de apoio a bibliotecas de UI
├── providers/    # Providers React (contextos globais)
├── schemas/      # Schemas de validação (zod) dos formulários da aplicação
├── styles/       # Estilos globais (Tailwind)
├── types/        # Contratos de tipos (TypeScript) espelhando a API externa
└── utils/        # Funções utilitárias (sessão, cookies, tratamento de erros de API)
```

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) 22 ou superior
- [npm](https://www.npmjs.com/)
- Uma instância da **API backend** deste sistema em execução e acessível (não incluída neste repositório)

---

## 🚀 Instalação e Configuração

1. Clone o repositório:

   ```bash
   git clone https://github.com/ruansantosmatos/form-system-web.git
   cd form-system-web
   ```

2. Instale as dependências:

   ```bash
   npm ci
   ```

3. Copie o arquivo de variáveis de ambiente de exemplo e preencha os valores:

   ```bash
   cp .example-env .env.local
   ```

   | Variável | Descrição |
   | --- | --- |
   | `API_URL` | URL base da API backend, usada nas chamadas feitas pelo servidor Next.js. |
   | `COOKIE_DOMAIN` | Domínio usado ao repassar/definir os cookies de sessão. |
   | `NEXT_PUBLIC_API_URL` | URL base da API exposta ao client-side. |

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000).

---

## 📜 Scripts Disponíveis

| Script | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Next.js. |
| `npm run build` | Gera o build de produção. |
| `npm run start` | Executa o build de produção já gerado. |
| `npm run lint` | Executa o ESLint sobre o projeto. |
| `npm run format` | Formata o código com Prettier. |
| `npm run format:check` | Verifica a formatação sem alterar arquivos. |

---

## 🐳 Deploy com Docker

O projeto inclui um `Dockerfile` multi-stage que gera uma imagem enxuta usando a saída `standalone` do Next.js.

```bash
docker build --build-arg NEXT_PUBLIC_API_URL=https://api.exemplo.com -t form-system-web .
docker run -p 3000:3000 --env API_URL=https://api.exemplo.com --env COOKIE_DOMAIN=exemplo.com form-system-web
```

> `NEXT_PUBLIC_API_URL` é um argumento de build (embutido no bundle do client), enquanto `API_URL` e `COOKIE_DOMAIN` são variáveis de runtime lidas pelo servidor Next.js.

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Antes de abrir um Pull Request, leia o guia de contribuição em [CONTRIBUTING.md](./CONTRIBUTING.md), que descreve o padrão de commits, o fluxo de branches e as convenções de código adotadas no projeto.

---

## 📄 Licença

Este projeto está licenciado sob os termos da [Apache License 2.0](./LICENSE).
