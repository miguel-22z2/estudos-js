const botaoPermanente = document.getElementById('botao-permanente');
const campoPrevisao = document.getElementById('campo-previsao');
const inputPrevisao = campoPrevisao.querySelector('input');

botaoPermanente.addEventListener('click', () => {
    // esconde ou mostra a Previsão de Retorno
    const permanente = campoPrevisao.classList.toggle('oculto');

    botaoPermanente.classList.toggle('ativo', permanente);
    botaoPermanente.setAttribute('aria-checked', permanente);

    // se for permanente, limpa a previsão que estava preenchida
    if (permanente) inputPrevisao.value = '';
});