const formContato = document.querySelector('.contato-form');

formContato.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = formContato.querySelector('input[type="text"]').value.trim();
    const email = formContato.querySelector('input[type="email"]').value.trim();
    const mensagem = formContato.querySelector('textarea').value.trim();

    const dadosFormulario = {
        nome: nome,
        email: email,
        mensagem: mensagem
    };

    // Enviar dados para o Formspree, onde ele reenviara para o meu email
    fetch('https://formspree.io/f/xanabdzj', { 
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosFormulario) 
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error('Falha no envio da mensagem.');
    })
    .then(data => {
        // Exibe a mensagem de sucesso 
        alert('Mensagem enviada com sucesso! Obrigado pelo contato.');
        formContato.reset();
    })
    .catch((error) => {
        // Alerta em caso de erro
        console.error('Erro:', error);
        alert('Ocorreu um erro ao tentar enviar a mensagem. Tente novamente.');
    });
});