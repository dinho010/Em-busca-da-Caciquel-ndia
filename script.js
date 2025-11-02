// Seleciona todos os botões com a classe .btn-proximo
const botoesAvancar = document.querySelectorAll('.btn-proximo');

// Para cada botão, adiciona o evento de clique
botoesAvancar.forEach(botao => {
    botao.addEventListener('click', function() {
        // Encontra o passo atual (ativo)
        const passoAtual = document.querySelector('.passo.ativo');
        // Identifica o ID do próximo passo pelo atributo data-proximo
        const idProximoPasso = 'passo-' + this.getAttribute('data-proximo');

        // Remove a classe "ativo" do passo atual
        passoAtual.classList.remove('ativo');

        // Adiciona a classe "ativo" ao próximo passo
        const proximo = document.getElementById(idProximoPasso);
        if (proximo) {
            proximo.classList.add('ativo');
        } else {
            console.error('Passo não encontrado:', idProximoPasso);
        }
    });
});
