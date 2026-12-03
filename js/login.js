const formularioLogin = document.querySelector("#form-login");
const mensagemErro = document.querySelector("#mensagem-erro");
const botaoEntrar = formularioLogin.querySelector("button");

formularioLogin.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const email = document.querySelector("#campo-email").value;
  const senha = document.querySelector("#campo-senha").value;

  mensagemErro.textContent = "";
  botaoEntrar.disabled = true;
  botaoEntrar.textContent = "Entrando...";

  try {
    const token = await fazerLogin(email, senha);
    localStorage.setItem("token", token);
    window.location.href = "painel.html";
  } catch (erro) {
    mensagemErro.textContent = erro.message;
  } finally {
    botaoEntrar.disabled = false;
    botaoEntrar.textContent = "Entrar";
  }
});
