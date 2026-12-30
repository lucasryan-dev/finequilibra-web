(function () {
  const salvo = localStorage.getItem("tema");
  document.documentElement.dataset.tema = salvo ?? "escuro";
})();

function alternarTema() {
  const atual = document.documentElement.dataset.tema;
  const novo = atual === "escuro" ? "claro" : "escuro";
  document.documentElement.dataset.tema = novo;
  localStorage.setItem("tema", novo);
  return novo;
}
