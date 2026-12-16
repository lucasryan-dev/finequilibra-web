const formDados = document.querySelector("#form-dados");
const botaoSalvar = document.querySelector("#botao-salvar");
const mensagemDados = document.querySelector("#mensagem-dados");

const formSenha = document.querySelector("#form-senha");
const botaoTrocarSenha = document.querySelector("#botao-trocar-senha");
const mensagemSenha = document.querySelector("#mensagem-senha");

const botaoExcluirConta = document.querySelector("#botao-excluir-conta");
const mensagemExcluir = document.querySelector("#mensagem-excluir");

function preencherFormulario(perfil) {
  document.querySelector("#campo-nome").value = perfil.nome;
  document.querySelector("#campo-email").value = perfil.email;
}

function tratarErro(erro, mensagem) {
  if (erro.message === "SESSAO_EXPIRADA") {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  } else {
    mensagem.textContent = erro.message;
  }
}

async function carregarPerfil() {
  try {
    const perfil = await buscarPerfil(token);
    preencherFormulario(perfil);
  } catch (erro) {
    tratarErro(erro, document.querySelector("#mensagem-erro"));
  }
}

formDados.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const dados = {
    nome: document.querySelector("#campo-nome").value.trim(),
    email: document.querySelector("#campo-email").value.trim(),
  };

  botaoSalvar.disabled = true;
  botaoSalvar.textContent = "Salvando...";
  mensagemDados.textContent = "";

  try {
    const perfil = await atualizarPerfil(token, dados);
    preencherFormulario(perfil);
    mensagemDados.textContent = "Dados salvos.";
  } catch (erro) {
    tratarErro(erro, mensagemDados);
  } finally {
    botaoSalvar.disabled = false;
    botaoSalvar.textContent = "Salvar";
  }
});

formSenha.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const senhaAtual = document.querySelector("#campo-senha-atual").value;
  const novaSenha = document.querySelector("#campo-nova-senha").value;
  const confirmacao = document.querySelector("#campo-confirmar-senha").value;

  mensagemSenha.textContent = "";

  if (novaSenha !== confirmacao) {
    mensagemSenha.textContent = "A nova senha e a confirmação não são iguais.";
    return;
  }

  botaoTrocarSenha.disabled = true;
  botaoTrocarSenha.textContent = "Trocando...";

  try {
    await alterarSenha(token, senhaAtual, novaSenha);
    formSenha.reset();
    mensagemSenha.textContent = "Senha trocada.";
  } catch (erro) {
    tratarErro(erro, mensagemSenha);
  } finally {
    botaoTrocarSenha.disabled = false;
    botaoTrocarSenha.textContent = "Trocar senha";
  }
});

botaoExcluirConta.addEventListener("click", async function () {
  const confirmou = await confirmar(
    "Excluir sua conta?",
    "Sua conta, suas categorias e seus lançamentos serão apagados. Não dá para desfazer.",
  );
  if (!confirmou) {
    return;
  }

  botaoExcluirConta.disabled = true;
  botaoExcluirConta.textContent = "Excluindo...";
  mensagemExcluir.textContent = "";

  try {
    await excluirConta(token);
    localStorage.removeItem("token");
    window.location.href = "index.html";
  } catch (erro) {
    tratarErro(erro, mensagemExcluir);
    botaoExcluirConta.disabled = false;
    botaoExcluirConta.textContent = "Excluir minha conta";
  }
});

carregarPerfil();
