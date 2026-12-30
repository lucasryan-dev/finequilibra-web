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

As cores ficam em **variáveis CSS** (`--fundo`, `--superficie`, `--texto`, `--borda`...). O modo escuro só troca os valores dessas variáveis em `:root[data-tema="escuro"]`, sem duplicar nenhuma regra, e usa `color-scheme: dark` para os campos nativos do navegador (como o calendário) também ficarem escuros.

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
- [x] Categorias: criar e excluir, mostrando a mensagem da API quando o nome se repete ou a categoria está em uso
- [x] Janela de confirmação própria (`<dialog>`) antes de excluir lançamentos e categorias
- [x] Logo do FinEquilibra na aba do navegador
- [x] Perfil: ver e editar nome e e-mail, trocar a senha e excluir a conta
- [x] Perfil: descrição "Sobre você", com contador de caracteres
- [x] Perfil: foto com prévia antes de enviar, validação de tipo e tamanho e upload com `FormData` (a API guarda a foto no Cloudinary)
- [x] Lançamentos: totais do mês (receitas, despesas e saldo), cartão com os 5 maiores gastos e lista agrupada por dia ("Hoje", "Ontem" ou a data), com o total de cada dia
- [x] Lançamentos: cada lançamento num cartão com emoji da categoria, bolinha na cor do grupo e valor com sinal; o formulário abre numa janela (`<dialog>`)
- [x] Cabeçalho com a foto (ou as iniciais) e o primeiro nome do usuário em todas as páginas, levando ao perfil
- [x] Modo escuro: botão 🌙/☀️ no cabeçalho, com a escolha salva no `localStorage` e aplicada antes de a página aparecer
- [x] Perfil: cartão de apresentação com faixa na cor da marca, foto grande e troca de foto ao passar o mouse (ou pelo teclado)
- [x] Perfil: seções em grade 2×2 (dados pessoais, segurança, resumo e exclusão de conta), em uma coluna no celular
- [x] Perfil: resumo com o total de lançamentos e de categorias, buscados ao mesmo tempo com `Promise.all`
- [x] Recuperação de senha: link "Esqueceu a senha?" no login, pedido do link por e-mail e tela para criar a senha nova, que tira o token da barra de endereço logo depois de ler
- [ ] Versão em Angular

## 🧩 Como funciona

| Arquivo                 | Papel                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `js/api.js`             | Todas as chamadas à API (`fazerLogin`, `criarConta`, `buscarResumo`, `buscarDicas`, `buscarTransacoes`, `buscarCategorias`, `criarTransacao`, `excluirTransacao`, `criarCategoria`, `excluirCategoria`, `buscarPerfil`, `atualizarPerfil`, `alterarSenha`, `excluirConta`, `enviarFoto`, `solicitarRecuperacao`, `redefinirSenha`, `contarLancamentos`). A `contarLancamentos` pede só 1 item da listagem paginada e lê o `page.totalElements`, sem baixar todos os lançamentos. A `lerMensagemErro` lê a mensagem de erro da API para mostrar ao usuário. Um 401 vira o erro `SESSAO_EXPIRADA`. |
| `js/cadastro.js`        | Confere se as senhas são iguais, cria a conta e já faz o login.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `js/categorias.js`      | Busca as categorias e coloca cada uma na coluna do seu grupo. Também cria e exclui categorias.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `js/tema.js`            | Carregado no `<head>` de todas as páginas: aplica o tema salvo antes de a página aparecer (sem piscar branco) e tem a `alternarTema`.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `js/comum.js`           | Código usado por todas as páginas logadas: proteção pelo token, botão Sair, foto e nome no cabeçalho, botão do tema, `formatarMoeda`, `formatarData` e `confirmar`, que abre a janela de confirmação e devolve uma `Promise` com a resposta.                                                                                                                                                                                                                                                                                                                                                     |
| `js/login.js`           | Envia o formulário, guarda o token e abre o Início.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `js/esqueci-senha.js`   | Pede o link de recuperação e mostra sempre a mesma mensagem, exista o e-mail ou não.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `js/redefinir-senha.js` | Lê o token da URL com `URLSearchParams`, apaga ele da barra de endereço com `history.replaceState`, confere as senhas e envia a senha nova.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `js/lancamentos.js`     | Busca as transações do mês e calcula no navegador os totais, os maiores gastos (`filter`, `sort` e `slice`) e o agrupamento por dia (`Map` e `reduce`). Monta os cartões com `createElement` e `textContent` (o texto do usuário nunca vira HTML). Também cadastra lançamentos pela janela e exclui com confirmação.                                                                                                                                                                                                                                                                             |
| `js/perfil.js`          | Preenche o cartão do topo e o resumo (lançamentos e categorias). Carrega e salva os dados do perfil (nome, e-mail e descrição, sempre enviando o perfil completo no `PUT`), envia a foto (mostrando as iniciais de quem ainda não tem), troca a senha e exclui a conta (com confirmação), apagando o token em seguida.                                                                                                                                                                                                                                                                           |
| `js/painel.js`          | Controla o mês exibido (objeto `Date`), busca o resumo e as dicas desse mês e preenche a frase, a barra e os cards.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

## ▶️ Como rodar

Na pasta do projeto, rode um servidor local:

```bash
python3 -m http.server 5500
```

e abra `http://localhost:5500`. A extensão **Live Server** do VS Code (botão "Go Live") também funciona.

## 👤 Autor

**Lucas Ryan**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-ryan-33848524b/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/lucasryan-dev)
