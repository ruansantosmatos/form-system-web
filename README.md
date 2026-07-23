# 📋 Form System Web

> Aplicação web para criação, publicação e coleta de respostas de formulários dinâmicos.

[![Licença: Apache 2.0](https://img.shields.io/badge/Licen%C3%A7a-Apache%202.0-blue.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-black?logo=shadcnui&logoColor=white)](https://ui.shadcn.com/)
[![dnd kit](https://img.shields.io/badge/dnd--kit-black)](https://dndkit.com/)
[![GitHub](https://img.shields.io/badge/GitHub-repo-181717?logo=github&logoColor=white)](https://github.com/ruansantosmatos/form-system-web)

🔗 **Produção:** [formsystemapp.com](https://formsystemapp.com/) · 🔌 **API/Backend:** [api-form-system](https://github.com/ruansantosmatos/api-form-system)

---

## 📑 Sumário

- [📖 Sobre o Projeto](#-sobre-o-projeto)
- [✨ Funcionalidades](#-funcionalidades)
- [🧱 Stack Tecnológica](#-stack-tecnológica)
- [🚀 Instalação e Configuração](#-instalação-e-configuração)
- [🔐 Autenticação e Sessão](#-autenticação-e-sessão)
- [📁 Estrutura de Pastas](#-estrutura-de-pastas)
- [📜 Scripts Disponíveis](#-scripts-disponíveis)
- [🤝 Contribuindo](#-contribuindo)
- [📄 Licença](#-licença)

---

## 📖 Sobre o Projeto

**Form System Web** é a aplicação frontend de um sistema de criação e gerenciamento de formulários dinâmicos, similar em propósito a ferramentas como Google Forms ou Typeform. Ela permite que um usuário autenticado crie formulários organizados em **seções** e **campos** de diferentes tipos, configure regras de publicação (janela de disponibilidade, limite de respostas, exigência de autenticação, etc.), compartilhe o formulário publicado através de um link público e acompanhe as respostas recebidas em um painel (dashboard) com opção de exportação.

Este repositório contém apenas a camada web (frontend). Toda a lógica de negócio e persistência de dados é fornecida pela API deste sistema, disponível em [github.com/ruansantosmatos/api-form-system](https://github.com/ruansantosmatos/api-form-system) e necessária para rodar a aplicação localmente. A versão em produção pode ser acessada em [formsystemapp.com](https://formsystemapp.com/).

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

## 🧱 Stack Tecnológica

| Camada               | Tecnologias                                                                                                                                              |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework            | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)                                                                           |
| Linguagem            | [TypeScript](https://www.typescriptlang.org/)                                                                                                            |
| Estilo/UI            | [Tailwind CSS 4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [shadcn](https://ui.shadcn.com/), [lucide-react](https://lucide.dev/) |
| Formulários          | [react-hook-form](https://react-hook-form.com/), [zod](https://zod.dev/), [@hookform/resolvers](https://github.com/react-hook-form/resolvers)            |
| Interação            | [@dnd-kit](https://dndkit.com/) (drag and drop de seções/campos)                                                                                         |
| Feedback de UI       | [sonner](https://sonner.emilkowal.ski/) (toasts)                                                                                                         |
| Qualidade de código  | [ESLint](https://eslint.org/), [Prettier](https://prettier.io/) (+ `prettier-plugin-tailwindcss`)                                                        |
| Empacotamento/Deploy | [Docker](https://www.docker.com/) (build multi-stage, saída `standalone`)                                                                                |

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

3. Copie o arquivo de variáveis de ambiente de exemplo e preencha os valores. `API_URL` e `NEXT_PUBLIC_API_URL` devem apontar para uma instância em execução da [API backend](https://github.com/ruansantosmatos/api-form-system):

   ```bash
   cp .example-env .env.local
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000).

---

## 🔐 Autenticação e Sessão

- A sessão é mantida via **cookies httpOnly** (access token + refresh token), definidos pela API e repassados pelo cliente HTTP (`src/api/http-client.ts`).

- Requisições autenticadas recebem o header `Authorization: Bearer <access_token>`; em caso de resposta `401`, o cliente HTTP tenta renovar os tokens automaticamente (`refreshTokens`) antes de repetir a chamada original.

- É suportada **autenticação em duas etapas (2FA)** baseada em TOTP, com QR Code de configuração e códigos de backup (`src/api/account`).

- Formulários publicados podem exigir autenticação do respondente ou aceitar respostas anônimas, conforme a configuração de `Publication`.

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

## 📜 Scripts Disponíveis

| Script                 | Descrição                                        |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Inicia o servidor de desenvolvimento do Next.js. |
| `npm run build`        | Gera o build de produção.                        |
| `npm run start`        | Executa o build de produção já gerado.           |
| `npm run lint`         | Executa o ESLint sobre o projeto.                |
| `npm run format`       | Formata o código com Prettier.                   |
| `npm run format:check` | Verifica a formatação sem alterar arquivos.      |

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Antes de abrir um Pull Request, leia o guia de contribuição em [CONTRIBUTING.md](./CONTRIBUTING.md), que descreve o padrão de commits, o fluxo de branches e as convenções de código adotadas no projeto.

---

## 📄 Licença

Este projeto está licenciado sob os termos da [Apache License 2.0](./LICENSE).
