# Guia de Contribuição

Obrigado por contribuir com o **Form System Web**! Este documento descreve o padrão de código, o fluxo de branches e o formato de commits usados no projeto, para que sua contribuição possa ser revisada e integrada com facilidade.

## 📑 Sumário

- [Pré-requisitos](#pré-requisitos)
- [Configurando o ambiente](#configurando-o-ambiente)
- [Fluxo de branches](#fluxo-de-branches)
- [Padrão de commits](#padrão-de-commits)
- [Padrões de código](#padrões-de-código)
- [Abrindo um Pull Request](#abrindo-um-pull-request)
- [Reportando bugs e sugerindo melhorias](#reportando-bugs-e-sugerindo-melhorias)

## Pré-requisitos

- Node.js 22 ou superior
- npm
- Acesso a uma instância da API backend (ver a variável `API_URL` no [README](./README.md#-instalação-e-configuração))

## Configurando o ambiente

```bash
git clone https://github.com/ruansantosmatos/form-system-web.git
cd form-system-web
npm ci
cp .example-env .env.local # preencha API_URL, COOKIE_DOMAIN e NEXT_PUBLIC_API_URL
npm run dev
```

## Fluxo de branches

O projeto segue um fluxo baseado em duas branches principais:

- `master` — reflete o que está em produção. Recebe apenas merges vindos de `develop`.
- `develop` — branch de integração, onde as branches de funcionalidade são mescladas via Pull Request.

Para contribuir, crie sua branch a partir de `develop` usando o prefixo que corresponde ao tipo de mudança:

| Prefixo           | Uso                                      |
| ----------------- | ---------------------------------------- |
| `feat/<nome>`     | Nova funcionalidade                      |
| `fix/<nome>`      | Correção de bug                          |
| `refactor/<nome>` | Refatoração sem mudança de comportamento |

Exemplo:

```bash
git checkout develop
git pull
git checkout -b feat/nome-da-funcionalidade
```

Abra o Pull Request da sua branch **para `develop`** (não para `master`).

## Padrão de commits

Os commits seguem o formato do [Conventional Commits](https://www.conventionalcommits.org/), prefixados por um emoji que identifica o tipo da mudança:

```
<emoji> <tipo>(<escopo opcional>): <descrição no imperativo>
```

| Emoji | Tipo           | Quando usar                                                       |
| ----- | -------------- | ----------------------------------------------------------------- |
| 🆕    | `feat`         | Nova funcionalidade                                               |
| 🐛    | `fix`          | Correção de bug                                                   |
| 🔧    | `refactor`     | Refatoração de código existente, sem alterar comportamento        |
| 🎨    | `style`        | Ajustes visuais/estilo que não alteram lógica                     |
| ⚙️    | `chore` / `ci` | Configuração de projeto, build, pipelines e tarefas de manutenção |
| 📝    | `docs`         | Alterações em documentação                                        |
| ✅    | `test`         | Inclusão ou ajuste de testes                                      |

O `<escopo opcional>` indica a área afetada e segue os módulos do projeto, como `form`, `section`, `field`, `auth`, `account`, `dashboard`, `respond`, `publication`, `api`, `home`, entre outros. Exemplos reais do histórico do projeto:

```
🆕 feat(dashboard): add submission export flow with result feedback
🐛 fix(auth): remove cookies with the correct domain on logout
🔧 refactor(api): centralize error handling with handleApiError utility
```

## Padrões de código

- **TypeScript** em todo o código-fonte; evite `any` e prefira os tipos já definidos em [`src/types`](src/types).
- **Formatação**: o projeto usa Prettier (sem ponto e vírgula, aspas simples, `printWidth` de 120 caracteres, classes Tailwind ordenadas pelo `prettier-plugin-tailwindcss`). Rode antes de commitar:

  ```bash
  npm run format
  ```

- **Lint**: o projeto usa ESLint com as regras de `eslint-config-next`. Rode antes de abrir o PR:

  ```bash
  npm run lint
  ```

- **Organização por domínio**: siga a estrutura já existente — chamadas de API em [`src/api/<domínio>`](src/api), tipos em [`src/types`](src/types), telas/blocos de funcionalidade em [`src/features/<domínio>`](src/features) e componentes de UI reutilizáveis em [`src/components`](src/components).
- **Validação de formulários**: novos formulários devem usar `react-hook-form` com schemas de validação em [`src/schemas`](src/schemas) usando `zod`.
- **Aliases de import**: utilize os aliases configurados (`@/*` e `@styles/*`) em vez de caminhos relativos longos.

## Abrindo um Pull Request

1. Garanta que `npm run lint` e `npm run format:check` passam sem erros.
2. Descreva claramente o que foi alterado e por quê.
3. Referencie a issue relacionada, se houver.
4. Abra o PR contra a branch `develop`.
5. Aguarde a revisão — ajustes podem ser solicitados antes do merge.

## Reportando bugs e sugerindo melhorias

Abra uma [issue](https://github.com/ruansantosmatos/form-system-web/issues) descrevendo:

- O comportamento esperado e o comportamento observado (no caso de bugs).
- Passos para reproduzir o problema.
- Contexto adicional relevante (ambiente, prints, logs).
