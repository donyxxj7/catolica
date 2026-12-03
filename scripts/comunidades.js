
document.addEventListener("DOMContentLoaded", function () {

    // Elementos principais
    const listaComunidades = document.getElementById("lista-comunidades");
    const campoPesquisa = document.getElementById("pesquisa-comunidades");
    const mensagemVazia = document.getElementById("mensagem-vazia");

    const botoesFiltro = document.querySelectorAll(".filtro");
    const botoesSeguir = document.querySelectorAll(".btn-seguir");
    const botoesSugestao = document.querySelectorAll(".btn-sugestao");

    // Guarda a ordem original dos cards
    const comunidades = Array.from(
        listaComunidades.querySelectorAll(".card-comunidade")
    );

    // Estado atual dos filtros
    let filtroAtual = "todas";
    let termoPesquisa = "";

    function atualizarComunidades() {

        // Cria uma cópia da lista para ordenar sem alterar a original
        let comunidadesFiltradas = [...comunidades];

        // Ordena conforme o filtro selecionado
        if (filtroAtual === "populares") {

            comunidadesFiltradas.sort(function (a, b) {
                return Number(b.dataset.membros) - Number(a.dataset.membros);
            });

        } else if (filtroAtual === "recentes") {

            comunidadesFiltradas.sort(function (a, b) {
                return Number(a.dataset.recente) - Number(b.dataset.recente);
            });

        }

        // Verifica o nome, usuário e descrição de cada comunidade
        let quantidadeEncontrada = 0;

        comunidadesFiltradas.forEach(function (comunidade) {

            const textoComunidade = comunidade.textContent.toLowerCase();

            const correspondePesquisa = textoComunidade.includes(termoPesquisa);

            // Mostra apenas os cards que correspondem à pesquisa
            if (correspondePesquisa) {

                comunidade.style.display = "block";
                quantidadeEncontrada++;

            } else {

                comunidade.style.display = "none";

            }

            // Reorganiza os cards na página
            listaComunidades.appendChild(comunidade);

        });

        // Exibe mensagem quando nenhum resultado é encontrado
        mensagemVazia.hidden = quantidadeEncontrada !== 0;

    }



    campoPesquisa.addEventListener("input", function () {

        termoPesquisa = campoPesquisa.value.toLowerCase().trim();

        atualizarComunidades();

    });


    botoesFiltro.forEach(function (botao) {

        botao.addEventListener("click", function () {

            // Remove o destaque dos outros filtros
            botoesFiltro.forEach(function (item) {
                item.classList.remove("ativo");
            });

            // Destaca o filtro selecionado
            botao.classList.add("ativo");

            // Atualiza o filtro atual
            filtroAtual = botao.dataset.filtro;

            atualizarComunidades();

        });

    });

    botoesSeguir.forEach(function (botao) {

        botao.addEventListener("click", function () {

            const estaSeguindo = botao.classList.toggle("seguindo");

            if (estaSeguindo) {

                botao.textContent = "Seguindo";

            } else {

                botao.textContent = "Seguir";

            }

        });

    });

    botoesSugestao.forEach(function (botao) {

        botao.addEventListener("click", function () {

            const foiAdicionado = botao.classList.toggle("adicionado");

            if (foiAdicionado) {

                botao.textContent = "✓";

            } else {

                botao.textContent = "+";

            }

        });

    });
    atualizarComunidades();

});
