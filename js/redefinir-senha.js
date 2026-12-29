const formulario = document.getElementById("form-redefinir");
const campoSenha = document.getElementById("campo-senha");
const campoConfirmar = document.getElementById("campo-confirmar");
const botao = document.getElementById("botao-salvar");
const mensagem = document.getElementById("mensagem");

const token = new URLSearchParams(window.location.search).get("token");
history.replaceState(null, "", "redefinir-senha.html");

if (!token) {
  mensagem.textContent = "Link inválido. Peça um novo na tela de login.";
  botao.disabled = true;
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const novaSenha = campoSenha.value;

  if (novaSenha.length < 8) {
    mensagem.textContent = "A senha precisa ter pelo menos 8 caracteres.";
    return;
  }

  if (novaSenha !== campoConfirmar.value) {
    mensagem.textContent = "As senhas não são iguais.";
    return;
  }

  botao.disabled = true;

  try {
    await redefinirSenha(token, novaSenha);
    mensagem.textContent =
      "Senha alterada! Agora é só entrar com a nova senha.";
    formulario.reset();
  } catch (erro) {
    mensagem.textContent = erro.message;
    botao.disabled = false;
  }
});
