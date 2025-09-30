// Async/Await + API
// Crie uma função buscarUsuarios() que consome a API https://jsonplaceholder.typicode.com/users
// Tipar corretamente a resposta da API.
// Retornar apenas id, name, email.

async function buscarCep(cep: string) {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    console.log(data);
}

buscarCep("38082672");
