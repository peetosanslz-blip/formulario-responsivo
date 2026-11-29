
// Selecionando o formulário
const formulario = document.querySelector("form");

// Selecionando os campos que serão validados
const telefone = document.getElementById("telefone");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const nascimento = document.getElementById("nascimento");

// Função para exibir a mensagem de erro
function mostrarErro(campo) {
    const mensagem = campo.parentElement.querySelector(".mensagem-erro");

    campo.classList.add("erro");
    mensagem.classList.add("visivel");
}

// Função para remover a mensagem de erro
function removerErro(campo) {
    const mensagem = campo.parentElement.querySelector(".mensagem-erro");

    campo.classList.remove("erro");
    mensagem.classList.remove("visivel");
}