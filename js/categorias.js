function mostrarCategorias(lista) {
  document.querySelectorAll(".lista-categorias").forEach(function (coluna) {
    coluna.innerHTML = "";
  });

  lista.forEach(function (categoria) {
    const item = document.createElement("li");

    const nome = document.createElement("span");
    nome.textContent = categoria.nome;
    item.appendChild(nome);

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "botao-excluir";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.setAttribute("aria-label", `Excluir ${categoria.nome}`);
    botaoExcluir.addEventListener("click", function () {
      excluir(categoria);
    });
    item.appendChild(botaoExcluir);

    const coluna = document.querySelector(`#lista-${categoria.grupo}`);
    coluna.appendChild(item);
  });
}

async function carregarCategorias() {
  try {
    const lista = await buscarCategorias(token);
    mostrarCategorias(lista);
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      document.querySelector("#mensagem-erro").textContent = erro.message;
    }
  }
}

const formulario = document.querySelector("#form-categoria");
const botaoAdicionar = document.querySelector("#botao-adicionar");
const mensagemForm = document.querySelector("#mensagem-form");

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const categoria = {
    nome: document.querySelector("#campo-nome").value.trim(),
    grupo: document.querySelector("#campo-grupo").value,
  };

  botaoAdicionar.disabled = true;
  botaoAdicionar.textContent = "Salvando...";
  mensagemForm.textContent = "";

  try {
    await criarCategoria(token, categoria);

    formulario.reset();
    mensagemForm.textContent = "Categoria criada.";
    carregarCategorias();
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      mensagemForm.textContent = erro.message;
    }
  } finally {
    botaoAdicionar.disabled = false;
    botaoAdicionar.textContent = "Adicionar";
  }
});

async function excluir(categoria) {
  const confirmou = await confirmar(
    "Excluir categoria?",
    `A categoria "${categoria.nome}" será apagada.`,
  );
  if (!confirmou) {
    return;
  }

  try {
    await excluirCategoria(token, categoria.id);
    mensagemForm.textContent = "Categoria excluída.";
    carregarCategorias();
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      mensagemForm.textContent = erro.message;
    }
  }
}
carregarCategorias();