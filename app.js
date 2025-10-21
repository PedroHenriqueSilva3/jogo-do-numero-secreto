let numerosSorteados = [];
let numeroSorteado;
let tentativas;
let numeroLimite = 100;


function alterarTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.3});
}

function gerarNumeroAleatorio() {
    if (numerosSorteados.length == numeroLimite) {
        alert('Todos os números já foram sorteados! Reiniciando a lista de números sorteados.');
        numerosSorteados = [];
    }
    let numero = parseInt(Math.random() * numeroLimite + 1);
    while (numerosSorteados.includes(numero)) {
        numero = parseInt(Math.random() * numeroLimite + 1);
    }
    numerosSorteados.push(numero);
    return numero;
    
}

function verificarChute() {
    tentativas++;
    let chute = document.querySelector('.container__input').value;
    let palavra = tentativas > 1 ? ' tentativas' : ' tentativa';
    
    if (chute < numeroSorteado) {
        alterarTexto('p', 'O número secreto é maior');
        limparCampo()
    } else if (chute > numeroSorteado) {
        alterarTexto('p', 'O número secreto é menor ');
        limparCampo();
    } else {
        alterarTexto('p', 'Parabéns! Você acertou o número secreto: ' + numeroSorteado + ' em ' + tentativas + palavra);
        alterarTexto('h1', 'Você venceu!');
        document.getElementById('reiniciar').removeAttribute('disabled')
    }
}

function limparCampo() {
    document.querySelector('.container__input').value = '';
}

function novoJogo() {
    numeroSorteado = gerarNumeroAleatorio();
    
    
    console.log(numerosSorteados);
    tentativas = 0;
    alterarTexto('h1', 'Jogo do numero secreto');
    alterarTexto('p', 'Digite um número entre 1 e '+ numeroLimite);
    limparCampo();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    }


novoJogo();
