
// ========================================
// 1. SELEÇÃO DOS ELEMENTOS
// ========================================

const formulario = document.querySelector("form");

const telefone = document.getElementById("telefone");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const nascimento = document.getElementById("nascimento");


// ========================================
// 2. FUNÇÕES AUXILIARES
// ========================================

// Exibe a mensagem de erro
function mostrarErro(campo) {
    const mensagem = campo.parentElement.querySelector(".mensagem-erro");

    campo.classList.add("erro");
    campo.setAttribute("aria-invalid", "true");

    mensagem.classList.add("visivel");
}

// Remove a mensagem de erro
function removerErro(campo) {
    const mensagem = campo.parentElement.querySelector(".mensagem-erro");

    campo.classList.remove("erro");
    campo.setAttribute("aria-invalid", "false");

    mensagem.classList.remove("visivel");
}


// ========================================
// 3. VALIDAÇÕES DOS CAMPOS
// ========================================

// Validação de telefone
function validarTelefone() {
    const valor = telefone.value.trim();
    const formatoTelefone = /^\(\d{2}\) \d{4,5}-\d{4}$/;

    if (!formatoTelefone.test(valor)) {
        mostrarErro(telefone);
        return false;
    }

    removerErro(telefone);
    return true;
}


// Validação de e-mail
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


// Validação de CPF
function validarCPF() {
    const valor = cpf.value.replace(/\D/g, "");

    // Verifica a quantidade de dígitos
    // e rejeita números repetidos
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


// ========================================
// 4. MÁSCARAS DE PREENCHIMENTO
// ========================================

// Telefone fixo ou celular
function mascaraTelefone(valor) {
    valor = valor.replace(/\D/g, "").slice(0, 11);

    if (valor.length <= 2) {
        return valor;
    }

    const ddd = valor.slice(0, 2);
    const numero = valor.slice(2);

    if (numero.length <= 4) {
        return `(${ddd}) ${numero}`;
    }

    const inicio = numero.slice(0, -4);
    const final = numero.slice(-4);

    return `(${ddd}) ${inicio}-${final}`;
}

// CPF: 000.000.000-00
function mascaraCPF(valor) {
    valor = valor.replace(/\D/g, "").slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    return valor;
}


// Data de nascimento: DD/MM/AAAA
function mascaraNascimento(valor) {
    valor = valor.replace(/\D/g, "").slice(0, 8);

    valor = valor.replace(/(\d{2})(\d)/, "$1/$2");
    valor = valor.replace(/(\d{2})(\d)/, "$1/$2");

    return valor;
}


// ========================================
// 5. EVENTOS DOS CAMPOS
// ========================================

// Configura a validação e a máscara de cada campo
function configurarCampo(campo, validar, mascara = null) {

    // Valida quando o usuário sai do campo
    campo.addEventListener("blur", validar);

    // Executa durante a digitação
    campo.addEventListener("input", function () {

        // Aplica a máscara, quando disponível
        if (mascara) {
            campo.value = mascara(campo.value);
        }

        // Verifica se o erro foi corrigido
        if (campo.classList.contains("erro")) {
            validar();
        }
    });
}


// Configuração individual dos campos
configurarCampo(telefone, validarTelefone, mascaraTelefone);
configurarCampo(email, validarEmail);
configurarCampo(cpf, validarCPF, mascaraCPF);
configurarCampo(nascimento, validarNascimento, mascaraNascimento);


// ========================================
// 6. VALIDAÇÃO NO ENVIO DO FORMULÁRIO
// ========================================

formulario.addEventListener("submit", function (evento) {

    // Impede o envio e o recarregamento da página
    evento.preventDefault();

    // Executa todas as validações
    const telefoneValido = validarTelefone();
    const emailValido = validarEmail();
    const cpfValido = validarCPF();
    const nascimentoValido = validarNascimento();

    // Verifica se todos os campos estão válidos
    const formularioValido =
        telefoneValido &&
        emailValido &&
        cpfValido &&
        nascimentoValido;

    if (!formularioValido) {

        // Direciona o usuário ao primeiro campo inválido
        const primeiroErro = formulario.querySelector(".erro");

        if (primeiroErro) {
            primeiroErro.focus();
        }

        return;
    }

    console.log("Todos os campos validados com sucesso!");
});
