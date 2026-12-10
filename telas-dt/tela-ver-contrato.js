const modalExcluir = document.getElementById('modalExcluir');
const botaoLixeira = document.querySelector('.botao-lixeira');
const botaoFechar = document.querySelector('.botao-fechar');       
const botaoConfirmar = document.querySelector('.botao-confirmar'); 

function fecharModal(valor) {
    if (modalExcluir.classList.contains('fechando')) return;

    modalExcluir.classList.add('fechando');

    modalExcluir.addEventListener('animationend', () => {
        modalExcluir.classList.remove('fechando');
        modalExcluir.close(valor);
    }, { once: true });
}

botaoLixeira.addEventListener('click', () => {
    modalExcluir.showModal();
});

botaoFechar.addEventListener('click', () => fecharModal('cancelar'));
botaoConfirmar.addEventListener('click', () => fecharModal('confirmar'));

modalExcluir.addEventListener('click', (e) => {
    if (e.target === modalExcluir) fecharModal('cancelar');
});

modalExcluir.addEventListener('cancel', (e) => {
    e.preventDefault();
    fecharModal('cancelar');
});

modalExcluir.addEventListener('close', () => {
    if (modalExcluir.returnValue === 'confirmar') {
        console.log('Contrato excluído');
    }
});