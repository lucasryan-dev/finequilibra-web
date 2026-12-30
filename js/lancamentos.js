const hoje = new Date();
let dataAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

const formulario = document.querySelector("#form-lancamento");
const botaoAdicionar = document.querySelector("#botao-adicionar");
const mensagemForm = document.querySelector("#mensagem-form");
const mensagemPagina = document.querySelector("#mensagem-pagina");
const dialogoLancamento = document.querySelector("#dialogo-lancamento");

const EMOJIS = {
  salario: "💰",
  moradia: "🏠",
  alimentacao: "🛒",
  transporte: "🚗",
  saude: "💊",
  lazer: "🎬",
  educacao: "📚",
  outros: "📦",
};

// ===== Funções de apoio =====
function semAcento(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function emojiDa(transacao) {
  const emoji = EMOJIS[semAcento(transacao.categoria.nome)];
  if (emoji) {
    return emoji;
  }
  return transacao.tipo === "RECEITA" ? "💵" : "🧾";
}

function valorComSinal(transacao) {
  const sinal = transacao.tipo === "RECEITA" ? "+ " : "− ";
  return sinal + formatarMoeda(transacao.valor);
}

function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) {
    elemento.className = classe;
  }
  if (texto !== undefined) {
    elemento.textContent = texto;
  }
  return elemento;
}

function dataDeHoje() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function dataDeOntem() {
  const ontem = new Date();
  ontem.setDate(ontem.getDate() - 1);
  const ano = ontem.getFullYear();
  const mes = String(ontem.getMonth() + 1).padStart(2, "0");
  const dia = String(ontem.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function tituloDoDia(texto) {
  if (texto === dataDeHoje()) {
    return "Hoje";
  }
  if (texto === dataDeOntem()) {
    return "Ontem";
  }

  const [ano, mes, dia] = texto.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  const titulo = data
    .toLocaleDateString("pt-BR", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })
    .replaceAll(".", "");
  return titulo[0].toUpperCase() + titulo.slice(1);
}

function tratarErro(erro, mensagem) {
  if (erro.message === "SESSAO_EXPIRADA") {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  } else {
    mensagem.textContent = erro.message;
  }
}

// ===== Título do mês =====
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
  mensagemPagina.textContent = "";
  carregarLancamentos();
}

// ===== Montar a tela =====
function criarItem(transacao, comExcluir) {
  const item = criar("li", "item-lancamento");

  const icone = criar("span", "item-icone", emojiDa(transacao));
  icone.setAttribute("aria-hidden", "true");

  const info = criar("div", "item-info");
  info.append(
    criar("span", "item-descricao", transacao.descricao),
    criar(
      "span",
      `item-categoria grupo-${transacao.categoria.grupo.toLowerCase()}`,
      transacao.categoria.nome,
    ),
  );

  const valor = criar("span", "item-valor", valorComSinal(transacao));
  if (transacao.tipo === "RECEITA") {
    valor.classList.add("valor-receita");
  }

  item.append(icone, info, valor);

  if (comExcluir) {
    const botaoExcluir = criar("button", "item-excluir", "×");
    botaoExcluir.type = "button";
    botaoExcluir.setAttribute("aria-label", `Excluir ${transacao.descricao}`);
    botaoExcluir.addEventListener("click", function () {
      excluir(transacao);
    });
    item.append(botaoExcluir);
  }

  return item;
}

function mostrarTotais(lista) {
  let receitas = 0;
  let despesas = 0;

  lista.forEach(function (transacao) {
    if (transacao.tipo === "RECEITA") {
      receitas += transacao.valor;
    } else {
      despesas += transacao.valor;
    }
  });

  const saldo = receitas - despesas;

  document.querySelector("#total-receitas").textContent =
    formatarMoeda(receitas);
  document.querySelector("#total-despesas").textContent =
    formatarMoeda(despesas);

  const campoSaldo = document.querySelector("#total-saldo");
  campoSaldo.textContent = formatarMoeda(saldo);
  campoSaldo.classList.toggle("valor-receita", saldo > 0);
  campoSaldo.classList.toggle("valor-negativo", saldo < 0);
}

function mostrarMaioresGastos(lista) {
  const despesas = lista
    .filter((transacao) => transacao.tipo === "DESPESA")
    .sort((a, b) => b.valor - a.valor)
    .slice(0, 5);

  const secao = document.querySelector("#maiores-gastos");
  const listaMaiores = document.querySelector("#lista-maiores");
  listaMaiores.innerHTML = "";

  secao.hidden = despesas.length === 0;

  despesas.forEach(function (transacao) {
    listaMaiores.append(criarItem(transacao, false));
  });
}

function mostrarPorDia(lista) {
  const container = document.querySelector("#lista-lancamentos");
  container.innerHTML = "";

  document.querySelector("#lista-vazia").hidden = lista.length !== 0;

  const dias = new Map();
  lista.forEach(function (transacao) {
    if (!dias.has(transacao.data)) {
      dias.set(transacao.data, []);
    }
    dias.get(transacao.data).push(transacao);
  });

  dias.forEach(function (transacoesDoDia, data) {
    const totalDoDia = transacoesDoDia.reduce(function (soma, transacao) {
      return transacao.tipo === "RECEITA"
        ? soma + transacao.valor
        : soma - transacao.valor;
    }, 0);

    const grupo = criar("div", "grupo-dia");

    const cabecalhoDia = criar("div", "grupo-dia-cabecalho");
    const total = criar(
      "span",
      "grupo-dia-total",
      (totalDoDia >= 0 ? "+ " : "− ") + formatarMoeda(Math.abs(totalDoDia)),
    );
    cabecalhoDia.append(criar("h3", "", tituloDoDia(data)), total);

    const itens = criar("ul", "lista-itens");
    transacoesDoDia.forEach(function (transacao) {
      itens.append(criarItem(transacao, true));
    });

    grupo.append(cabecalhoDia, itens);
    container.append(grupo);
  });
}

// ===== Carregar os dados =====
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
    mostrarTotais(lista);
    mostrarMaioresGastos(lista);
    mostrarPorDia(lista);
  } catch (erro) {
    tratarErro(erro, document.querySelector("#mensagem-erro"));
  }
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
    tratarErro(erro, mensagemForm);
  }
}

// ===== Novo lançamento (janela) =====
document.querySelector("#botao-novo").addEventListener("click", function () {
  formulario.reset();
  document.querySelector("#campo-data").value = dataDeHoje();
  mensagemForm.textContent = "";
  dialogoLancamento.showModal();
});

document
  .querySelector("#botao-cancelar")
  .addEventListener("click", function () {
    dialogoLancamento.close();
  });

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

    dialogoLancamento.close();
    mensagemPagina.textContent = "Lançamento adicionado.";

    const partes = transacao.data.split("-");
    dataAtual = new Date(Number(partes[0]), Number(partes[1]) - 1, 1);
    carregarLancamentos();
  } catch (erro) {
    tratarErro(erro, mensagemForm);
  } finally {
    botaoAdicionar.disabled = false;
    botaoAdicionar.textContent = "Adicionar";
  }
});

// ===== Excluir =====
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
    mensagemPagina.textContent = "Lançamento excluído.";
    carregarLancamentos();
  } catch (erro) {
    tratarErro(erro, mensagemPagina);
  }
}

// ===== Início =====
document.querySelector("#mes-anterior").addEventListener("click", function () {
  mudarMes(-1);
});
document.querySelector("#mes-seguinte").addEventListener("click", function () {
  mudarMes(1);
});

carregarCategorias();
carregarLancamentos();
