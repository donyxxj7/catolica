const chaveSeguidos = "gamezone.paginasSeguidas";

let seguidosTemporarios = new Set();
function fontesSeguidas() {
  try {
    const paginas = JSON.parse(localStorage.getItem(chaveSeguidos));
    return new Set(Array.isArray(paginas) ? paginas : []);
  } catch {
    return seguidosTemporarios;
  }
}

function alternarFonte(id) {
  const paginas = fontesSeguidas();
  if (paginas.has(id)) paginas.delete(id);
  else paginas.add(id);
  seguidosTemporarios = paginas;
  try { localStorage.setItem(chaveSeguidos, JSON.stringify([...paginas])); } catch { /* Prévia com armazenamento restrito. */ }
}

/* ELEMENTOS DA PÁGINA */
/* ============================= */

/* Campo onde o usuário pesquisa */
const campoPesquisa = document.querySelector("#campoPesquisa");

/* Todos os cards de jogos */
const cardsJogos = document.querySelectorAll(".card-jogo");

/* Todos os botões de categoria */
const botoesFiltro = document.querySelectorAll(".filtro");

/* Mensagem exibida quando nenhum jogo for encontrado */
const semResultados = document.querySelector("#semResultados");

/* Categoria inicialmente selecionada */
let categoriaSelecionada = "todos";

/* ============================= */
/* FUNÇÃO PARA FILTRAR OS JOGOS */
/* ============================= */

function filtrarJogos() {
  /* Pega o texto digitado na pesquisa */
  const textoPesquisa = campoPesquisa.value.toLowerCase().trim();

  /* Conta quantos jogos estão sendo exibidos */
  let jogosVisiveis = 0;

  cardsJogos.forEach(function (card) {
    /* Pega todo o texto existente no card */
    const textoCard = card.innerText.toLowerCase();

    /* Pega a categoria cadastrada no HTML */
    const categoriaCard = card.dataset.categoria;

    /* Verifica se o texto pesquisado existe no card */
    const correspondePesquisa = textoCard.includes(textoPesquisa);

    /* Verifica se a categoria selecionada corresponde */
    const correspondeCategoria =
      categoriaSelecionada === "todos" ||
      categoriaCard === categoriaSelecionada;

    /*
        O card só aparece se atender
        a pesquisa E a categoria.
        */

    if (correspondePesquisa && correspondeCategoria) {
      card.style.display = "block";

      jogosVisiveis++;
    } else {
      card.style.display = "none";
    }
  });

  /* ============================= */
  /* MENSAGEM SEM RESULTADOS */
  /* ============================= */

  if (jogosVisiveis === 0) {
    semResultados.style.display = "block";
  } else {
    semResultados.style.display = "none";
  }
}

/* ============================= */
/* PESQUISA */
/* ============================= */

/*
Toda vez que alguma coisa for digitada,
a função de filtro é executada.
*/

campoPesquisa.addEventListener("input", filtrarJogos);

/* ============================= */
/* FILTROS POR CATEGORIA */
/* ============================= */

botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    /*
            Remove a classe ativo
            de todos os botões.
            */

    botoesFiltro.forEach(function (outroBotao) {
      outroBotao.classList.remove("ativo");
    });

    /*
            Adiciona a classe ativo somente
            no botão que foi clicado.
            */

    botao.classList.add("ativo");

    /*
            Pega o valor do atributo
            data-categoria do botão.
            */

    categoriaSelecionada = botao.dataset.categoria;

    /* Atualiza os cards */

    filtrarJogos();
  });
});

const botoesSeguir = document.querySelectorAll("[data-fonte]");
function atualizarSeguidos() {
  const fontes = fontesSeguidas();
  for (const botao of botoesSeguir) {
    const seguindo = fontes.has(botao.dataset.fonte);
    botao.textContent = seguindo ? "Seguindo" : "Seguir";
    botao.classList.toggle("seguindo", seguindo);
    botao.setAttribute("aria-pressed", seguindo);
  }
}
for (const botao of botoesSeguir) {
  botao.addEventListener("click", () => {
    alternarFonte(botao.dataset.fonte);
    atualizarSeguidos();
  });
}
window.addEventListener("pageshow", atualizarSeguidos);
window.addEventListener("storage", atualizarSeguidos);
atualizarSeguidos();

for (const painel of document.querySelectorAll(".painel")) {
  const busca = painel.querySelector("input");
  function filtrarNoticias() {
    const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
    const fontes = fontesSeguidas();
    let total = 0;
    for (const artigo of painel.querySelectorAll("article")) {
      artigo.hidden = fontes.has(artigo.dataset.publicante) || !artigo.textContent.toLocaleLowerCase("pt-BR").includes(termo);
      if (!artigo.hidden) total++;
    }
    painel.querySelector(".mensagem").textContent = total ? "" : termo ? "Nenhuma notícia encontrada neste jogo." : "Você já segue as páginas que publicaram sobre este jogo.";
  }
  painel.addEventListener("beforetoggle", evento => {
    if (evento.newState === "open") {
      busca.value = "";
      filtrarNoticias();
    }
  });
  busca.addEventListener("input", filtrarNoticias);
  window.addEventListener("storage", filtrarNoticias);
}
const inicial = new URLSearchParams(location.search).get("jogo");
if (inicial) document.getElementById("jogo-" + inicial)?.showPopover();
