# FinEquilibra Web

Front-end do **FinEquilibra**, um app de finanças pessoais que organiza receitas e despesas pela regra 50/30/20 e, no futuro, vai conectar pessoas a profissionais de finanças.

Feito em **HTML, CSS e JavaScript puro**, consumindo a API REST do projeto. Depois desta versão, o front será refeito em Angular.

## 🌐 Site no ar

**https://lucasryan-dev.github.io/finequilibra-web/**

Publicado no **GitHub Pages**. A API libera essa origem pela variável de ambiente `CORS_ORIGENS` no Render.

## 🔗 Projeto relacionado

- **API (Java + Spring Boot):** [controle-financeiro-api](https://github.com/lucasryan-dev/controle-financeiro-api)
- **API no ar (Swagger):** https://controle-financeiro-api-uq3h.onrender.com/swagger-ui.html

## 🎨 Identidade visual

O logo é um **F** com um sinal de igual em que as duas barras representam duas pessoas se encontrando: quem procura ajuda e o profissional. As cores seguem essa ideia em toda a interface:

| Cor                    | Variável         | Significado                    |
| ---------------------- | ---------------- | ------------------------------ |
| Azul-marinho `#13213A` | `--marca`        | a marca, os botões e os textos |
| Azul `#2F55C9`         | `--voce`         | tudo o que é do usuário        |
| Laranja `#B4520F`      | `--profissional` | tudo o que é do profissional   |

Tipografia: **Schibsted Grotesk**.

## 📌 Status

- [x] Tela de login (layout e estilo)
- [x] Login funcionando com a API, com o token guardado no `localStorage`
- [x] Cadastro: criar conta com confirmação de senha, mensagens de erro vindas da API e entrada automática no painel
- [x] Botão de login com retorno visual: estados de hover, clique e foco pelo teclado, e "Entrando..." enquanto a API responde
- [x] Início: página protegida (sem token, volta para o login), cabeçalho e botão Sair
- [x] Início: resumo do mês (receitas, despesas e saldo) e regra 50/30/20 com barra animada e cards por grupo
- [x] Sessão vencida: se a API responde 401, o token é apagado e o usuário volta para o login
- [x] Navegação entre meses: setas ‹ › trocam o mês exibido, abrindo no mês atual
- [x] Mês sem lançamentos: em vez de valores zerados, mostra um aviso com o botão para registrar o primeiro lançamento
- [x] Lançamentos: tabela com as transações do mês (data, descrição, categoria e valor), com navegação entre meses
- [x] Lançamentos: formulário para cadastrar receitas e despesas, com categorias vindas da API e validação no navegador
- [x] Lançamentos: botão para excluir cada transação, com confirmação antes de apagar
- [x] Publicação do site no GitHub Pages
- [x] Categorias: as categorias do usuário separadas em colunas por grupo (necessidade, desejo e renda)
- [ ] Categorias: criar e excluir
- [ ] Recuperação de senha por e-mail (precisa de endpoints novos na API)
- [ ] Versão em Angular

## 🧩 Como funciona

| Arquivo             | Papel                                                                                                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `js/api.js`         | Todas as chamadas à API (`fazerLogin`, `criarConta`, `buscarResumo`, `buscarDicas`, `buscarTransacoes`, `buscarCategorias`, `criarTransacao`, `excluirTransacao`). Um 401 vira o erro `SESSAO_EXPIRADA`.              |
| `js/cadastro.js`    | Confere se as senhas são iguais, cria a conta e já faz o login.                                                                                                                                                       |
| `js/categorias.js`  | Busca as categorias e coloca cada uma na coluna do seu grupo.                                                                                                                                                         |
| `js/comum.js`       | Código usado por todas as páginas logadas: proteção pelo token, botão Sair, `formatarMoeda` e `formatarData`.                                                                                                         |
| `js/login.js`       | Envia o formulário, guarda o token e abre o Início.                                                                                                                                                                   |
| `js/lancamentos.js` | Busca as transações do mês e monta as linhas da tabela com `textContent` (o texto do usuário nunca vira HTML). Também carrega as categorias no formulário e envia novos lançamentos com `POST` e exclui com `DELETE`. |
| `js/painel.js`      | Controla o mês exibido (objeto `Date`), busca o resumo e as dicas desse mês e preenche a frase, a barra e os cards.                                                                                                   |

## ▶️ Como rodar

Abra a pasta no VS Code e use a extensão **Live Server** (botão "Go Live"). A página abre em `http://127.0.0.1:5500`.

## 👤 Autor

**Lucas Ryan**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-ryan-33848524b/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/lucasryan-dev)
