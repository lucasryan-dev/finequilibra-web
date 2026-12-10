// ===== Lista =====
function mostrarCategorias(lista) {
  document.querySelectorAll(".lista-categorias").forEach(function (coluna) {
    coluna.innerHTML = "";
  });

  lista.forEach(function (categoria) {
    const item = document.createElement("li");

    const nome = document.createElement("span");
    nome.textContent = categoria.nome;
    item.appendChild(nome);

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

carregarCategorias();
