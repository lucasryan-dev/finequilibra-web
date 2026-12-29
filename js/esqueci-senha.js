const formulario = document.getElementById("form-esqueci");
const campoEmail = document.getElementById("campo-email");
const botao = document.getElementById("botao-enviar");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const email = campoEmail.value.trim();
  if (!email) {
    mensagem.textContent = "Digite seu e-mail.";
    return;
  }

  botao.disabled = true;
  botao.textContent = "Enviando...";

  try {
    await solicitarRecuperacao(email);
    mensagem.textContent =
      "Se o e-mail estiver cadastrado, você vai receber um link em alguns minutos. Confira também o spam.";
    formulario.reset();
  } catch (erro) {
    mensagem.textContent = erro.message;
  } finally {
    botao.disabled = false;
    botao.textContent = "Enviar link";
  }
});
