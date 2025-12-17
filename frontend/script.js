function cadastrar() {
    fetch('http://localhost:3000/alunos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nome: nome.value,
            email: email.value,
            curso: curso.value
        })
    }).then(() => listar());
}

function listar() {
    fetch('http://localhost:3000/alunos')
        .then(res => res.json())
        .then(dados => {
            lista.innerHTML = '';
            dados.forEach(a => {
                lista.innerHTML += `<li>${a.nome} - ${a.curso}</li>`;
            });
        });
}

listar();
