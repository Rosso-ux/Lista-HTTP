// Seleciona a ul com a lista de usuarios no html
const tarefas = document.getElementById("listatarefas");
const email = document.getElementById("email");

//Faz uma requisição para a api externa para buscar todas as tarefas
fetch("https://crudcrud.com/api/93d681c5315f4930bb46626d378b4f7c/tarefas")
.then(resposta =>resposta.json())
.then((listaDeTarefas) => {

    //itera sobre cada tarefa do array
        listaDeTarefas.forEach(tarefa => {
            //Cria um novo elemento de lista (<li>)
            const item = document.createElement("li");
            //Define o conteúdo HTML do item ,incluindo descricao e botao
            item.innerHTML = `Nome: ${tarefa.descricao}<br>E-mail: ${tarefa.email} <button onclick="remove('${tarefa._id}')">X</button>`; //Acessar o elemento inteiro(html inteiro)
            //Adiciona o novo item á lista de tarefas no HTML
            tarefas.appendChild(item);

        });
})
// Adiciona um evento de clique ao botão "Adicionar"
document.getElementById("add").addEventListener("click", function() {

    // Seleciona o campo de entrada de texto onde a descrição da tarefa é inserida
    const descricao = document.getElementById("tarefa").value; //descricao esta em value
    const email = document.getElementById("email").value;

    fetch("https://crudcrud.com/api/93d681c5315f4930bb46626d378b4f7c/tarefas",{
        // Define o método HTTP como POST para criar uma nova tarefa tambem GET, POST, PUT, DELETE
        method: "POST",
        // Define os cabeçalhos da requisição, especificando que o corpo será em JSON
        headers: {
            "Content-Type": "application/json"
        },
        // Converte o objeto de tarefa em uma string JSON e o envia no corpo da requisição
        body: JSON.stringify({
             descricao: descricao, 
             email: email
            })
    })
    .then(resposta => resposta.json())
    .then(tarefa => {
        // Cria um novo elemento de lista (<li>)
        const item = document.createElement("li");
        // Define o conteúdo HTML do item, incluindo descrição e botão
        item.innerHTML = `Nome: ${tarefa.descricao}<br>E-mail: ${tarefa.email} <button onclick="remove('${tarefa._id}')">X</button>`;
        // Adiciona o novo item à lista de tarefas no HTML
        tarefas.appendChild(item);
    })
    .catch(erro => console.error(erro));
})

function remove(id) {
    fetch(`https://crudcrud.com/api/93d681c5315f4930bb46626d378b4f7c/tarefas/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        // Remove o item da lista de tarefas no HTML
        const item = document.querySelector(`li button[onclick="remove('${id}')"]`).parentElement;
        tarefas.removeChild(item);
    })
    .catch(erro => console.error(erro));
}