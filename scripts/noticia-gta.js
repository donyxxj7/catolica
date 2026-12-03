// GAMEZONE — interações da notícia GTA VI.
// Esta página é um protótipo sem banco de dados: os dados reiniciam ao atualizar.

var noticiaCurtida = false;
var numeroCurtidas = 1800;
var numeroComentarios = 326;

function atualizarCurtidas() {
    var botao = document.getElementById('botaoCurtirNoticia');
    botao.textContent = (noticiaCurtida ? '♥ ' : '♡ ') + numeroCurtidas.toLocaleString('pt-BR');
    botao.setAttribute('aria-pressed', String(noticiaCurtida));
    botao.setAttribute('aria-label', noticiaCurtida ? 'Descurtir notícia' : 'Curtir notícia');
}

function curtirNoticia() {
    if (noticiaCurtida) {
        numeroCurtidas = numeroCurtidas - 1;
        noticiaCurtida = false;
    } else {
        numeroCurtidas = numeroCurtidas + 1;
        noticiaCurtida = true;
    }
    atualizarCurtidas();
}

// Os dois botões da Redação seguem a mesma conta; outros perfis são independentes.
function alternarSeguir(botao) {
    var usuario = botao.getAttribute('data-usuario');
    var seguir = botao.textContent.trim() === 'Seguir';
    var botoes = document.querySelectorAll('.noticia-seguir, .comentario-seguir');
    for (var i = 0; i < botoes.length; i++) {
        if (botoes[i].getAttribute('data-usuario') === usuario) {
            botoes[i].textContent = seguir ? 'Seguindo' : 'Seguir';
            botoes[i].setAttribute('aria-pressed', String(seguir));
            if (seguir) {
                botoes[i].classList.add('seguindo');
            } else {
                botoes[i].classList.remove('seguindo');
            }
        }
    }
}

function mostrarMensagemCompartilhar(texto) {
    var mensagem = document.getElementById('mensagemCompartilhar');
    mensagem.hidden = false;
    mensagem.textContent = texto;
}

function compartilharNoticia() {
    var endereco = window.location.href;
    // Em páginas locais, o clipboard pode estar bloqueado; sempre há alternativa visível.
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(endereco).then(function () {
            mostrarMensagemCompartilhar('Link copiado! Já pode compartilhar.');
        }).catch(function () {
            mostrarMensagemCompartilhar('Copie este endereço: ' + endereco);
        });
    } else {
        mostrarMensagemCompartilhar('Copie este endereço: ' + endereco);
    }
}

function atualizarContadorComentarios() {
    document.getElementById('contadorComentariosTitulo').textContent = '(' + numeroComentarios + ')';
    document.getElementById('contadorComentariosAcao').textContent = '💬 ' + numeroComentarios;
}

function responderComentario(nome) {
    var campo = document.getElementById('campoComentario');
    campo.value = '@' + nome + ' ';
    campo.focus();
    campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function criarComentario(usuario, iniciais, texto, momento, podeResponder) {
    var comentario = document.createElement('div');
    comentario.className = 'comentario';

    var avatar = document.createElement('div');
    avatar.className = 'comentario-avatar avatar-eu';
    avatar.textContent = iniciais;

    var conteudo = document.createElement('div');
    conteudo.className = 'comentario-conteudo';

    var dados = document.createElement('p');
    dados.className = 'comentario-dados';
    var nome = document.createElement('strong');
    nome.textContent = usuario;
    var data = document.createElement('span');
    data.textContent = ' ' + momento;
    dados.appendChild(nome);
    dados.appendChild(data);

    var corpo = document.createElement('p');
    corpo.textContent = texto; // Não interpreta HTML escrito por visitantes.

    conteudo.appendChild(dados);
    conteudo.appendChild(corpo);

    if (podeResponder) {
        var links = document.createElement('p');
        links.className = 'comentario-links';
        var responder = document.createElement('button');
        responder.type = 'button';
        responder.className = 'botao-responder';
        responder.textContent = 'Responder';
        responder.setAttribute('data-usuario', usuario);
        responder.addEventListener('click', function () {
            responderComentario(usuario);
        });
        links.appendChild(responder);
        conteudo.appendChild(links);
    }

    comentario.appendChild(avatar);
    comentario.appendChild(conteudo);
    return comentario;
}

function adicionarComentario() {
    var campo = document.getElementById('campoComentario');
    var mensagem = document.getElementById('mensagemComentario');
    var texto = campo.value.trim();

    if (texto === '') {
        mensagem.textContent = 'Digite um comentário antes de publicar.';
        campo.focus();
        return;
    }
    var novoComentario = criarComentario('Você', 'EU', texto, 'Publicado agora', false);
    document.getElementById('listaComentarios').prepend(novoComentario);
    numeroComentarios = numeroComentarios + 1;
    atualizarContadorComentarios();
    campo.value = '';
    mensagem.textContent = 'Comentário publicado nesta demonstração!';
}

function carregarComentarios() {
    var lista = document.getElementById('listaComentarios');
    var botao = document.getElementById('botaoCarregarComentarios');
    // Três exemplos adicionais da lista já contada; não altera o total.
    var exemplos = [
        ['GamerSC', 'GS', 'Quero explorar Vice City assim que lançar.'],
        ['LaraGamer', 'LG', 'Espero novidades sobre os personagens!'],
        ['Jogador123', 'J1', 'Essa notícia me deixou mais curioso.']
    ];
    for (var i = 0; i < exemplos.length; i++) {
        lista.appendChild(criarComentario(exemplos[i][0], exemplos[i][1], exemplos[i][2], 'Exemplo da comunidade', true));
    }
    botao.textContent = 'Comentários de exemplo carregados';
    botao.disabled = true;
}

// Não há API de respostas: mostra claramente que a seção é demonstrativa.
function verRespostas(botao) {
    var bloco = botao.parentElement;
    var aviso = bloco.querySelector('.comentario-respostas-aviso');
    if (aviso) {
        aviso.remove();
    } else {
        aviso = document.createElement('span');
        aviso.className = 'comentario-respostas-aviso';
        aviso.textContent = ' Respostas completas ainda não estão disponíveis neste protótipo.';
        bloco.appendChild(aviso);
    }
}

function iniciarNoticia() {
    var botaoCurtir = document.getElementById('botaoCurtirNoticia');
    if (!botaoCurtir) return;

    botaoCurtir.addEventListener('click', curtirNoticia);
    atualizarCurtidas();

    var botoesSeguir = document.querySelectorAll('.noticia-seguir, .comentario-seguir');
    for (var i = 0; i < botoesSeguir.length; i++) {
        botoesSeguir[i].addEventListener('click', function () {
            alternarSeguir(this);
        });
    }

    document.getElementById('botaoCompartilhar').addEventListener('click', compartilharNoticia);
    document.getElementById('botaoComentar').addEventListener('click', adicionarComentario);
    document.getElementById('botaoCarregarComentarios').addEventListener('click', carregarComentarios);

    var botoesResponder = document.querySelectorAll('.botao-responder');
    for (var j = 0; j < botoesResponder.length; j++) {
        botoesResponder[j].addEventListener('click', function () {
            responderComentario(this.getAttribute('data-usuario'));
        });
    }

    var botoesVerRespostas = document.querySelectorAll('.botao-ver-respostas');
    for (var k = 0; k < botoesVerRespostas.length; k++) {
        botoesVerRespostas[k].addEventListener('click', function () {
            verRespostas(this);
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarNoticia);
} else {
    iniciarNoticia();
}
