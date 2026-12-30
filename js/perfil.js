// ===== Elementos =====
const formDados = document.querySelector("#form-dados");
const botaoSalvar = document.querySelector("#botao-salvar");
const mensagemDados = document.querySelector("#mensagem-dados");
const campoDescricao = document.querySelector("#campo-descricao");
const contadorDescricao = document.querySelector("#contador-descricao");

const fotoPreview = document.querySelector("#foto-preview");
const fotoIniciais = document.querySelector("#foto-iniciais");
const campoFoto = document.querySelector("#campo-foto");
const botaoEnviarFoto = document.querySelector("#botao-enviar-foto");
const mensagemFoto = document.querySelector("#mensagem-foto");

const formSenha = document.querySelector("#form-senha");
const botaoTrocarSenha = document.querySelector("#botao-trocar-senha");
const mensagemSenha = document.querySelector("#mensagem-senha");

const botaoExcluirConta = document.querySelector("#botao-excluir-conta");
const mensagemExcluir = document.querySelector("#mensagem-excluir");

const TIPOS_DE_FOTO = ["image/jpeg", "image/png", "image/webp"];
const TAMANHO_MAXIMO = 2 * 1024 * 1024; // 2 MB em bytes

let fotoEscolhida = null;

// ===== Funções de apoio =====
function atualizarContador() {
  contadorDescricao.textContent = `${campoDescricao.value.length}/500`;
}

function iniciais(nome) {
  const partes = nome.trim().split(" ").filter(Boolean);
  const primeira = partes[0]?.[0] ?? "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function mostrarFoto(perfil) {
  if (perfil.fotoUrl) {
    fotoPreview.src = perfil.fotoUrl;
    fotoPreview.hidden = false;
    fotoIniciais.hidden = true;
  } else {
    fotoIniciais.textContent = iniciais(perfil.nome);
    fotoIniciais.hidden = false;
    fotoPreview.hidden = true;
  }
}

function preencherFormulario(perfil) {
  document.querySelector("#campo-nome").value = perfil.nome;
  document.querySelector("#campo-email").value = perfil.email;
  campoDescricao.value = perfil.descricao ?? "";
  atualizarContador();
  mostrarFoto(perfil);
}

function tratarErro(erro, mensagem) {
  if (erro.message === "SESSAO_EXPIRADA") {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  } else {
    mensagem.textContent = erro.message;
  }
}

campoDescricao.addEventListener("input", atualizarContador);

// ===== Carregar e salvar os dados =====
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
    descricao: campoDescricao.value,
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

// ===== Foto: escolher e ver a prévia =====
campoFoto.addEventListener("change", function () {
  const arquivo = campoFoto.files[0];
  mensagemFoto.textContent = "";

  if (!arquivo) {
    return;
  }

  // as mesmas regras da API, para avisar antes de enviar
  if (!TIPOS_DE_FOTO.includes(arquivo.type)) {
    mensagemFoto.textContent = "A foto deve ser JPG, PNG ou WEBP.";
    campoFoto.value = "";
    return;
  }

  if (arquivo.size > TAMANHO_MAXIMO) {
    mensagemFoto.textContent = "A foto deve ter no máximo 2 MB.";
    campoFoto.value = "";
    return;
  }

  fotoEscolhida = arquivo;
  fotoPreview.src = URL.createObjectURL(arquivo); // prévia: o arquivo ainda está só no computador
  fotoPreview.hidden = false;
  fotoIniciais.hidden = true;
  botaoEnviarFoto.hidden = false;
});

// ===== Foto: enviar =====
botaoEnviarFoto.addEventListener("click", async function () {
  if (!fotoEscolhida) {
    return;
  }

  botaoEnviarFoto.disabled = true;
  botaoEnviarFoto.textContent = "Enviando...";
  mensagemFoto.textContent = "";

  try {
    const perfil = await enviarFoto(token, fotoEscolhida);
    URL.revokeObjectURL(fotoPreview.src); // libera a memória da prévia
    mostrarFoto(perfil); // agora a foto vem do Cloudinary
    mensagemFoto.textContent = "Foto atualizada.";
    botaoEnviarFoto.hidden = true;
    campoFoto.value = "";
    fotoEscolhida = null;
  } catch (erro) {
    tratarErro(erro, mensagemFoto);
  } finally {
    botaoEnviarFoto.disabled = false;
    botaoEnviarFoto.textContent = "Enviar foto";
  }
});

// ===== Trocar a senha =====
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

// ===== Excluir a conta =====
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

function preencherCartao(perfil) {
  document.getElementById("cartao-nome").textContent = perfil.nome;
  document.getElementById("cartao-email").textContent = perfil.email;

  const descricao = document.getElementById("cartao-descricao");

  if (perfil.descricao) {
    descricao.textContent = perfil.descricao;
    descricao.classList.remove("vazia");
  } else {
    descricao.textContent =
      'Conte um pouco sobre você na seção "Dados pessoais".';
    descricao.classList.add("vazia");
  }
}

async function carregarResumo() {
  const campoLancamentos = document.getElementById("resumo-lancamentos");
  const campoCategorias = document.getElementById("resumo-categorias");

  try {
    const [totalLancamentos, categorias] = await Promise.all([
      contarLancamentos(token),
      buscarCategorias(token),
    ]);

    campoLancamentos.textContent =
      totalLancamentos > 0 ? totalLancamentos : "Nenhum ainda";
    campoLancamentos.classList.toggle("resumo-texto", totalLancamentos === 0);

    campoCategorias.textContent = categorias.length;
  } catch (erro) {
    console.error("Erro no resumo:", erro);
    campoLancamentos.textContent = "–";
    campoCategorias.textContent = "–";
  }
}

carregarPerfil();
carregarResumo();
