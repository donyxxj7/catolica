// variáveis, funções, if/else, eventos e DOM.

var categoriaAtual = "Todas";

function filtrarNoticias(categoria) {
    categoriaAtual = categoria;

    document.getElementById("categoriaTodas").className = "";
    document.getElementById("categoriaLancamentos").className = "";
    document.getElementById("categoriaAtualizacoes").className = "";
    document.getElementById("categoriaIndustria").className = "";
    document.getElementById("categoriaEsports").className = "";

    if (categoria == "Todas") {
        document.getElementById("categoriaTodas").className = "selecionado";
    }
    if (categoria == "Lançamentos") {
        document.getElementById("categoriaLancamentos").className = "selecionado";
    }
    if (categoria == "Atualizações") {
        document.getElementById("categoriaAtualizacoes").className = "selecionado";
    }
    if (categoria == "Indústria") {
        document.getElementById("categoriaIndustria").className = "selecionado";
    }
    if (categoria == "eSports") {
        document.getElementById("categoriaEsports").className = "selecionado";
    }

    atualizarNoticias();
}

function buscarNoticias() {
    atualizarNoticias();
}

function verificarNoticia(id, categoria, pesquisa) {
    var card = document.getElementById(id);
    var mostrar = true;

    if (categoriaAtual != "Todas" && categoriaAtual != categoria) {
        mostrar = false;
    }

    if (pesquisa != "" && card.innerHTML.toLowerCase().indexOf(pesquisa) == -1) {
        mostrar = false;
    }

    if (mostrar == true) {
        card.style.display = "block";
    } else {
        card.style.display = "none";
    }

    return mostrar;
}

function atualizarNoticias() {
    var pesquisa = document.getElementById("campoBuscaNoticias").value.toLowerCase();

    var gta = verificarNoticia("cardGTA", "Lançamentos", pesquisa);
    var witcher = verificarNoticia("cardWitcher", "Atualizações", pesquisa);
    var samurai = verificarNoticia("cardSamurai", "Lançamentos", pesquisa);
    var xbox = verificarNoticia("cardXbox", "Indústria", pesquisa);
    var valorant = verificarNoticia("cardValorant", "eSports", pesquisa);
    var elden = verificarNoticia("cardElden", "Atualizações", pesquisa);

    var total = 0;

    if (gta == true) total = total + 1;
    if (witcher == true) total = total + 1;
    if (samurai == true) total = total + 1;
    if (xbox == true) total = total + 1;
    if (valorant == true) total = total + 1;
    if (elden == true) total = total + 1;

    if (gta == false && witcher == false && samurai == false) {
        document.getElementById("gradePrincipal").style.display = "none";
    } else {
        document.getElementById("gradePrincipal").style.display = "flex";
    }

    if (xbox == false && valorant == false && elden == false) {
        document.getElementById("gradeSecundaria").style.display = "none";
    } else {
        document.getElementById("gradeSecundaria").style.display = "flex";
    }

    if (total == 0) {
        document.getElementById("mensagemNoticias").style.display = "block";
    } else {
        document.getElementById("mensagemNoticias").style.display = "none";
    }
}
