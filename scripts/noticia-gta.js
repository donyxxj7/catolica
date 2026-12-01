// variáveis, funções, if/else, while, eventos e DOM.

var noticiaCurtida = false;
var numeroCurtidas = 1800;
var numeroComentarios = 326;

function curtirNoticia() {
    var botao = document.getElementById("botaoCurtirNoticia");

    if (noticiaCurtida == false) {
        noticiaCurtida = true;
        numeroCurtidas = numeroCurtidas + 1;
        botao.innerHTML = "♥ " + numeroCurtidas + " curtidas";
    } else {
        noticiaCurtida = false;
        numeroCurtidas = numeroCurtidas - 1;
        botao.innerHTML = "♡ " + numeroCurtidas + " curtidas";
    }
}

function alternarSeguir(botao) {
    if (botao.innerHTML == "Seguir") {
        botao.innerHTML = "Seguindo";
    } else {
        botao.innerHTML = "Seguir";
    }
}

function compartilharNoticia() {
    var mensagem = document.getElementById("mensagemCompartilhar");
    mensagem.style.display = "block";
    mensagem.innerHTML = "Copie o endereço desta página para compartilhar: " + document.URL;
}

function limparTexto(texto) {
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

function adicionarComentario() {
    var campo = document.getElementById("campoComentario");
    var texto = campo.value;
    var textoSeguro = limparTexto(texto);

    if (texto == "") {
        document.getElementById("mensagemComentario").innerHTML = "Digite seu comentário antes de publicar.";
    } else {
        var novoComentario = '<div class="comentario"><div class="comentario-avatar avatar-eu">EU</div><div class="comentario-conteudo"><p class="comentario-dados"><strong>Você</strong> <span>Publicado agora</span></p><p>' + textoSeguro + '</p><p class="comentario-links">Seu comentário</p></div></div>';
        var lista = document.getElementById("listaComentarios");

        lista.innerHTML = novoComentario + lista.innerHTML;

        numeroComentarios = numeroComentarios + 1;
        document.getElementById("contadorComentariosTitulo").innerHTML = "(" + numeroComentarios + ")";
        document.getElementById("contadorComentariosAcao").innerHTML = "💬 " + numeroComentarios;

        campo.value = "";
        document.getElementById("mensagemComentario").innerHTML = "Comentário publicado!";
    }
}

function responderComentario(nome) {
    document.getElementById("campoComentario").value = "@" + nome + " ";
}

function carregarComentarios() {
    document.getElementById("comentariosExtras").style.display = "block";
    document.getElementById("botaoCarregarComentarios").style.display = "none";
}
