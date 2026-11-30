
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

// Validação de CPF
function validarCPF() {
    const valor = cpf.value.replace(/\D/g, "");

    // Verifica a quantidade de dígitos e números repetidos
    if (valor.length !== 11 || /^(\d)\1{10}$/.test(valor)) {
        mostrarErro(cpf);
        return false;
    }

    // Calcula os dois dígitos verificadores
    for (let i = 9; i < 11; i++) {
        let soma = 0;

        for (let j = 0; j < i; j++) {
            soma += Number(valor[j]) * (i + 1 - j);
        }

        let digito = (soma * 10) % 11;

        if (digito === 10) {
            digito = 0;
        }

        if (digito !== Number(valor[i])) {
            mostrarErro(cpf);
            return false;
        }
    }

    removerErro(cpf);
    return true;
}

// Validação ao sair do campo
cpf.addEventListener("blur", validarCPF);

// Validação durante a correção
cpf.addEventListener("input", function () {
    if (cpf.classList.contains("erro")) {
        validarCPF();
    }
});

// Validação de data de nascimento
function validarNascimento() {
    const valor = nascimento.value.trim();
    const formatoData = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!formatoData.test(valor)) {
        mostrarErro(nascimento);
        return false;
    }

    const [dia, mes, ano] = valor.split("/").map(Number);

    const data = new Date(ano, mes - 1, dia);
    const hoje = new Date();

    // Verifica se a data realmente existe
    const dataValida =
        data.getDate() === dia &&
        data.getMonth() === mes - 1 &&
        data.getFullYear() === ano;

    // Rejeita datas inexistentes ou futuras
    if (!dataValida || data > hoje) {
        mostrarErro(nascimento);
        return false;
    }

    removerErro(nascimento);
    return true;
}

// Validação ao sair do campo
nascimento.addEventListener("blur", validarNascimento);

// Validação durante a correção
nascimento.addEventListener("input", function () {
    if (nascimento.classList.contains("erro")) {
        validarNascimento();
    }
});
