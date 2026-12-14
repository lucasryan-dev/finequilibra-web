const hoje = new Date();
let dataAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

function atualizarTitulo() {
  const mesAno = dataAtual.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  document.querySelector("#titulo-mes").textContent =
    mesAno[0].toUpperCase() + mesAno.slice(1);
}

function mudarMes(quantidade) {
  dataAtual = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth() + quantidade,
    1,
  );
  carregarLancamentos();
}

function mostrarLancamentos(lista) {
  const corpo = document.querySelector("#lista-lancamentos");
  corpo.innerHTML = "";

  document.querySelector("#lista-vazia").hidden = lista.length !== 0;

  lista.forEach(function (transacao) {
    const linha = document.createElement("tr");
    linha.innerHTML =
      "<td></td><td></td><td></td><td class='coluna-valor'></td><td class='coluna-acoes'></td>";
    const celulas = linha.querySelectorAll("td");

    celulas[0].textContent = formatarData(transacao.data);
    celulas[1].textContent = transacao.descricao;
    celulas[2].textContent = transacao.categoria.nome;

    const sinal = transacao.tipo === "RECEITA" ? "+ " : "− ";
    celulas[3].textContent = sinal + formatarMoeda(transacao.valor);
    if (transacao.tipo === "RECEITA") {
      celulas[3].classList.add("valor-receita");
    }

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "botao-excluir";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.setAttribute("aria-label", `Excluir ${transacao.descricao}`);
    botaoExcluir.addEventListener("click", function () {
      excluir(transacao);
    });
    celulas[4].appendChild(botaoExcluir);

    corpo.appendChild(linha);
  });
}

async function carregarLancamentos() {
  try {
    atualizarTitulo();

    const ano = dataAtual.getFullYear();
    const mes = dataAtual.getMonth() + 1;
    const mesTexto = String(mes).padStart(2, "0");
    const ultimoDia = new Date(ano, mes, 0).getDate();

    const inicio = `${ano}-${mesTexto}-01`;
    const fim = `${ano}-${mesTexto}-${ultimoDia}`;

    const lista = await buscarTransacoes(token, inicio, fim);
    mostrarLancamentos(lista);
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      document.querySelector("#mensagem-erro").textContent = erro.message;
    }
  }
}

const formulario = document.querySelector("#form-lancamento");
const botaoAdicionar = document.querySelector("#botao-adicionar");
const mensagemForm = document.querySelector("#mensagem-form");

function dataDeHoje() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

async function carregarCategorias() {
  try {
    const categorias = await buscarCategorias(token);
    const select = document.querySelector("#campo-categoria");
    select.innerHTML = '<option value="">Escolha...</option>';

    categorias.forEach(function (categoria) {
      const opcao = document.createElement("option");
      opcao.value = categoria.id;
      opcao.textContent = categoria.nome;
      select.appendChild(opcao);
    });
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      mensagemForm.textContent = erro.message;
    }
  }
}

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const transacao = {
    descricao: document.querySelector("#campo-descricao").value,
    valor: Number(document.querySelector("#campo-valor").value),
    tipo: document.querySelector("#campo-tipo").value,
    categoriaId: Number(document.querySelector("#campo-categoria").value),
    data: document.querySelector("#campo-data").value,
  };

  botaoAdicionar.disabled = true;
  botaoAdicionar.textContent = "Salvando...";
  mensagemForm.textContent = "";

  try {
    await criarTransacao(token, transacao);

    formulario.reset();
    document.querySelector("#campo-data").value = dataDeHoje();
    mensagemForm.textContent = "Lançamento adicionado.";

    const partes = transacao.data.split("-");
    dataAtual = new Date(Number(partes[0]), Number(partes[1]) - 1, 1);
    carregarLancamentos();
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

async function excluir(transacao) {
  const confirmou = await confirmar(
    "Excluir lançamento?",
    `"${transacao.descricao}" será apagado e sairá do resumo do mês.`,
  );
  if (!confirmou) {
    return;
  }

  try {
    await excluirTransacao(token, transacao.id);
    mensagemForm.textContent = "Lançamento excluído.";
    carregarLancamentos();
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      mensagemForm.textContent = erro.message;
    }
  }
}

document.querySelector("#mes-anterior").addEventListener("click", function () {
  mudarMes(-1);
});
document.querySelector("#mes-seguinte").addEventListener("click", function () {
  mudarMes(1);
});

document.querySelector("#campo-data").value = dataDeHoje();
carregarCategorias();
carregarLancamentos();