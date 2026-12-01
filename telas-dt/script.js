const botoes = document.querySelectorAll('.botoes-navegador button');

function atualizar(botaoAtivo) {
    botoes.forEach(b => b.classList.toggle('ativo', b === botaoAtivo));
}

botoes.forEach(b => b.addEventListener('click', () => atualizar(b)));

atualizar(document.querySelector('.botao-novo'));