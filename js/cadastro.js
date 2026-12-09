const formularioCadastro = document.querySelector("#form-cadastro");
const mensagemErro = document.querySelector("#mensagem-erro");
const botaoCriar = formularioCadastro.querySelector("button");

formularioCadastro.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const nome = document.querySelector("#campo-nome").value.trim();
  const email = document.querySelector("#campo-email").value.trim();
  const senha = document.querySelector("#campo-senha").value;
  const confirmacao = document.querySelector("#campo-confirmar").value;

  mensagemErro.textContent = "";

  if (senha !== confirmacao) {
    mensagemErro.textContent = "As senhas não coincidem.";
    return;
  }

  botaoCriar.disabled = true;
  botaoCriar.textContent = "Criando conta...";

  try {
    await criarConta(nome, email, senha);

    // conta criada: já entra com o mesmo e-mail e senha
    const token = await fazerLogin(email, senha);
    localStorage.setItem("token", token);
    window.location.href = "painel.html";
  } catch (erro) {
    mensagemErro.textContent = erro.message;
  } finally {
    botaoCriar.disabled = false;
    botaoCriar.textContent = "Criar conta";
  }
});
