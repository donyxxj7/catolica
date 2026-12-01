/* ============================= */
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

/* ============================= */
/* BOTÕES SEGUIR */
/* ============================= */

const botoesSeguir = document.querySelectorAll(".comunidade button");

botoesSeguir.forEach(function (botao) {
  botao.addEventListener("click", function () {
    /*
            Verifica o texto atual do botão.
            */

    if (botao.innerText === "Seguir") {
      botao.innerText = "Seguindo";

      botao.classList.add("seguindo");
    } else {
      botao.innerText = "Seguir";

      botao.classList.remove("seguindo");
    }
  });
});
