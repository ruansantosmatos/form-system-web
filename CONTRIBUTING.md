# Contribuindo

Guia de convenções usadas neste repositório. O objetivo é manter o histórico do Git legível e o processo de Pull Request previsível — não é um tutorial de setup (isso está no [README](README.md#-instalação-e-configuração)).

## 📑 Sumário

- [Fluxo de trabalho](#-fluxo-de-trabalho)
- [Branches](#-branches)
- [Commits](#-commits)
- [Antes de abrir um Pull Request](#-antes-de-abrir-um-pull-request)
- [Pull Requests](#-pull-requests)

## 🔀 Fluxo de trabalho

Todo trabalho nasce a partir de `develop` e volta para `develop` via Pull Request — nunca há push direto. `hotfix/*` é a única exceção: vai direto para `master`.

```mermaid
graph LR
    feat["feat/*"] --> develop
    fix["fix/*"] --> develop
    refactor["refactor/*"] --> develop
    docs["docs/*"] --> develop
    ci["ci/*"] --> develop
    develop --> master
    hotfix["hotfix/*"] -.direto, urgente.-> master
```

## 🌿 Branches

Nomeie branches como `<tipo>/<descrição-curta>`, a partir de `develop`:

| Prefixo     | Uso                                             | Exemplo real            |
| ----------- | ------------------------------------------------ | ------------------------ |
| `feat/`     | Nova funcionalidade                              | `feat/ia`                |
| `fix/`      | Correção de bug                                  | `fix/exception-handling` |
| `refactor/` | Refatoração sem mudança de comportamento externo | `refactor/components`    |
| `docs/`     | Documentação (README, CONTRIBUTING, releases)    | `docs/update`             |
| `ci/`       | Docker, pipelines, configuração de build         | `ci/docker`               |
| `hotfix/`   | Correção urgente, direto sobre `master`/produção | —                         |

Exemplo:

```bash
git checkout develop
git pull
git checkout -b feat/nome-da-funcionalidade
```

## 📝 Commits

Formato: `<emoji> <tipo>(<escopo opcional>): <descrição no imperativo>`

| Emoji | Tipo             | Quando usar                                                            |
| ----- | ---------------- | ------------------------------------------------------------------------ |
| 🆕    | `feat`           | Nova funcionalidade ou tela                                             |
| 🐛    | `fix`            | Correção de bug                                                         |
| 🔧    | `refactor`       | Mudança de estrutura interna sem alterar comportamento externo          |
| 🎨    | `style`          | Ajustes visuais/estilo que não alteram lógica                           |
| 📘    | `docs`           | Documentação (README, CONTRIBUTING, notas de release)                  |
| ⚙️    | `chore` / `ci`   | Configuração de projeto, Docker, pipelines e tarefas de manutenção     |
| 🔀    | —                | Reservado para commits de merge (gerados pelo GitHub ao aceitar um PR) |

O escopo entre parênteses é o(s) módulo(s) afetado(s) — `auth`, `account`, `ia`, `form`, `section`, `field`, `image`, `publication`, `submission`, `dashboard`, `respond`, `home`, `seo`, `api`, `docker`... Múltiplos módulos são separados por vírgula, sem espaço.

<details>
<summary>Exemplos reais do histórico</summary>

```
🆕 feat(ia): adicionar geração de formulários com IA
🐛 fix(auth): remove cookies with the correct domain on logout
🔧 refactor(api): centralize error handling with handleApiError utility
📘 docs: update readme
```

</details>

## ✅ Antes de abrir um Pull Request

- [ ] `npm run lint` e `npm run format:check` passam sem erros
- [ ] Testou a mudança manualmente no navegador (o projeto ainda não tem suíte de testes automatizados)

Se a mudança adiciona ou altera uma chamada de API:

- [ ] Criou/atualizou o arquivo em `src/api/<domínio>` e exportou no `index.ts` do domínio
- [ ] Atualizou os tipos correspondentes em [`src/types`](src/types)

Se a mudança adiciona ou altera um formulário de UI:

- [ ] Usa `react-hook-form` com schema de validação `zod` em [`src/schemas`](src/schemas)

Se a mudança afeta um fluxo documentado no [README](README.md) (autenticação e sessão, publicação, geração com IA):

- [ ] Atualizou a seção correspondente do README.md

## 🔁 Pull Requests

- Título curto, no mesmo padrão dos commits (`🆕 feat(form): ...`)
- Descreva o **porquê** da mudança, não só o **o quê** — o diff já mostra o que mudou
- `hotfix/*` pode ir direto para `master`; os demais passam por `develop`
