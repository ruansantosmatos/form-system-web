# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/), e o versionamento segue [SemVer](https://semver.org/lang/pt-BR/).

## [1.3.0] - 2026-07-29

### Added

- Botão "Gerar com IA" na tela inicial, com diálogo de prompt (até 4000 caracteres) que cria um formulário completo — seções e perguntas — a partir de uma descrição em texto livre
- Integração com o endpoint `POST /forms/generate`, com tratamento dedicado dos erros `400`/`402`/`422`/`429`/`504` do fluxo de geração
- Card de "Provedor de IA" na tela de conta: cadastro, edição e remoção da própria chave de API por provedor, com exibição mascarada da chave salva
- Listagem dos modelos disponíveis por provedor (contexto, limite de tokens de saída, custo por milhão de tokens) e ativação/desativação do modelo em uso — apenas um modelo ativo por vez
- Diálogo de aviso quando a conta ainda não tem um provedor de IA configurado, com atalho direto para as configurações
- Seção de IA na landing page pública, explicando o modelo de "traga sua própria chave" e a segurança no armazenamento

### Changed

- Logo das telas de login e cadastro passa a redirecionar para a landing page em vez da tela de login
- Responsividade ajustada nos cards de Segurança e IA da tela de conta

## [1.0.0] - 2026-07-23

### Added

- Autenticação completa: cadastro, login, recuperação/redefinição de senha, login social (Google/GitHub) e verificação em duas etapas (TOTP)
- Sessão via cookies httpOnly (access token + refresh token), com renovação automática em respostas `401`
- Construtor de formulários com seções e campos reordenáveis via drag and drop, clonagem e mesclagem de seções
- 7 tipos de campo: texto simples, texto longo, múltipla escolha, caixa de seleção, data, hora e data/hora
- Upload de imagens para seções e campos via URL pré-assinada, com preview na edição, no preview e na tela de resposta
- Publicação de formulário com link público, configuração de janela de disponibilidade, limite de respostas, resposta anônima e resposta única por usuário
- Preview do formulário como o respondente o verá, antes da publicação
- Dashboard de respostas com listagem paginada, detalhamento por submissão e exportação dos dados
- Busca, favoritos, listagem paginada e ordenação dos formulários do usuário
