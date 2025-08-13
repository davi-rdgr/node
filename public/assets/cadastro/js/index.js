const formulario = document.getElementById('cadastro-form');
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(formulario);
    const data = Object.fromEntries(formData);

    let res = await fetch('http://localhost:3010/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    if (!res.ok) {
        console.error("Erro ao cadastrar usuário.");
    }

    formulario.reset();
});