// variáveis, funções, if/else, eventos e DOM.

function abrirAbaPerfil(aba) {
    document.getElementById("conteudoPublicacoes").style.display = "none";
    document.getElementById("conteudoComentarios").style.display = "none";
    document.getElementById("conteudoSalvos").style.display = "none";

    document.getElementById("abaPublicacoes").className = "";
    document.getElementById("abaComentarios").className = "";
    document.getElementById("abaSalvos").className = "";

    if (aba == "publicacoes") {
        document.getElementById("conteudoPublicacoes").style.display = "block";
        document.getElementById("abaPublicacoes").className = "aba-ativa";
    }
    if (aba == "comentarios") {
        document.getElementById("conteudoComentarios").style.display = "block";
        document.getElementById("abaComentarios").className = "aba-ativa";
    }
    if (aba == "salvos") {
        document.getElementById("conteudoSalvos").style.display = "block";
        document.getElementById("abaSalvos").className = "aba-ativa";
    }
}

function abrirEdicaoPerfil() {
    document.getElementById("formularioEdicao").style.display = "block";
    document.getElementById("novoNomePerfil").value = document.getElementById("nomePerfil").innerHTML;
    document.getElementById("novaBioPerfil").value = document.getElementById("bioPerfil").innerHTML;
    document.getElementById("mensagemEdicaoPerfil").innerHTML = "";
}

function limparTextoPerfil(texto) {
    while (texto.indexOf("&") != -1) {
        texto = texto.replace("&", "&amp;");
    }
    while (texto.indexOf("<") != -1) {
        texto = texto.replace("<", "&lt;");
    }
    while (texto.indexOf(">") != -1) {
        texto = texto.replace(">", "&gt;");
    }
    return texto;
}

function salvarEdicaoPerfil() {
    var nome = document.getElementById("novoNomePerfil").value;
    var bio = document.getElementById("novaBioPerfil").value;

    if (nome == "") {
        document.getElementById("mensagemEdicaoPerfil").innerHTML = "Informe um nome para o perfil.";
    } else {
        document.getElementById("nomePerfil").innerHTML = limparTextoPerfil(nome);
        document.getElementById("bioPerfil").innerHTML = limparTextoPerfil(bio);
        document.getElementById("formularioEdicao").style.display = "none";
    }
}

function cancelarEdicaoPerfil() {
    document.getElementById("formularioEdicao").style.display = "none";
}
