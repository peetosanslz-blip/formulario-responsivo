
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


// Função para validar o telefone
function validarTelefone() {
    const valor = telefone.value.trim();

    const formatoTelefone = /^\(\d{2}\) \d{5}-\d{4}$/;

    if (!formatoTelefone.test(valor)) {
        mostrarErro(telefone);
        return false;
    }

    removerErro(telefone);
    return true;
}

// Valida quando o usuário sai do campo
telefone.addEventListener("blur", validarTelefone);

// Valida durante a correção do campo
telefone.addEventListener("input", function () {
    if (telefone.classList.contains("erro")) {
        validarTelefone();
    }
});

// Função para validar o e-mail
function validarEmail() {
    const valor = email.value.trim();

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(valor)) {
        mostrarErro(email);
        return false;
    }

    removerErro(email);
    return true;
}

// Valida quando o usuário sai do campo
email.addEventListener("blur", validarEmail);

// Valida durante a correção do campo
email.addEventListener("input", function () {
    if (email.classList.contains("erro")) {
        validarEmail();
    }
});
