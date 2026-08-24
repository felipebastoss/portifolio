/* ============================================
   FUNCIONALIDADES DO PORTFÓLIO EM JAVASCRIPT
   Arquivo: script.js
   ============================================ */

// ============================================
// SELEÇÃO DE ELEMENTOS DO DOM
// ============================================

const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const contatoForm = document.getElementById('contatoForm');
const modalConfirmacao = document.getElementById('modalConfirmacao');
const btnModalFechar = document.querySelector('.btn-modal-fechar');
const modalFechar = document.querySelector('.modal-fechar');
const navLinks = document.querySelectorAll('.nav-link');
const formInputs = {
    nome: document.getElementById('nome'),
    email: document.getElementById('email'),
    assunto: document.getElementById('assunto'),
    mensagem: document.getElementById('mensagem')
};

// ============================================
// 1. MENU RESPONSIVO (HAMBURGER)
// ============================================

/**
 * Alterna a visibilidade do menu em dispositivos móveis
 * Adiciona/remove a classe 'ativo' para mostrar/esconder o menu
 */
menuToggle.addEventListener('click', function () {
    navbar.classList.toggle('ativo');

    // Animar o menu hamburger
    const spans = menuToggle.querySelectorAll('span');
    if (navbar.classList.contains('ativo')) {
        spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans.forEach(span => {
            span.style.transform = '';
            span.style.opacity = '';
        });
    }
});

/**
 * Fecha o menu quando um link de navegação é clicado
 * Melhora a experiência em dispositivos móveis
 */
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navbar.classList.remove('ativo');

        // Resetar animação do hamburger
        const spans = menuToggle.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = '';
            span.style.opacity = '';
        });

        // Atualizar classe 'ativo' no link clicado
        navLinks.forEach(l => l.classList.remove('ativo'));
        this.classList.add('ativo');
    });
});

// ============================================
// 2. TEMA CLARO/ESCURO
// ============================================

/**
 * Carrega o tema salvo do localStorage
 * Se não houver preferência salva, usa o tema claro como padrão
 */
function carregarTema() {
    const temaSalvo = localStorage.getItem('tema');

    if (temaSalvo === 'escuro') {
        document.body.classList.add('tema-escuro');
        themeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('tema-escuro');
        themeToggle.textContent = '🌙';
    }
}

/**
 * Alterna entre tema claro e escuro
 * Salva a preferência no localStorage para persistência
 */
themeToggle.addEventListener('click', function () {
    const temaBodies = document.body.classList.contains('tema-escuro');

    if (temaBodies) {
        // Mudar para tema claro
        document.body.classList.remove('tema-escuro');
        localStorage.setItem('tema', 'claro');
        themeToggle.textContent = '🌙';
    } else {
        // Mudar para tema escuro
        document.body.classList.add('tema-escuro');
        localStorage.setItem('tema', 'escuro');
        themeToggle.textContent = '☀️';
    }
});

// Carregar tema ao inicializar a página
carregarTema();

// ============================================
// 3. VALIDAÇÃO DE FORMULÁRIO
// ============================================

/**
 * Valida se um campo está preenchido
 * @param {string} valor - O valor do campo
 * @returns {boolean} true se não está vazio
 */
function validarCampoObrigatorio(valor) {
    return valor.trim().length > 0;
}

/**
 * Valida o formato do email usando expressão regular
 * @param {string} email - O email a ser validado
 * @returns {boolean} true se o email é válido
 */
function validarEmail(email) {
    // Padrão de email: usuario@dominio.com
    const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padrao.test(email);
}

/**
 * Exibe mensagem de erro para um campo específico
 * @param {HTMLElement} inputElement - O elemento input
 * @param {string} mensagem - Mensagem de erro a exibir
 */
function exibirErro(inputElement, mensagem) {
    const formGroup = inputElement.closest('.form-group');
    const erroElement = formGroup.querySelector('.mensagem-erro');

    formGroup.classList.add('erro');
    if (erroElement) {
        erroElement.textContent = mensagem;
    }
}

/**
 * Remove a mensagem de erro de um campo
 * @param {HTMLElement} inputElement - O elemento input
 */
function removerErro(inputElement) {
    const formGroup = inputElement.closest('.form-group');
    const erroElement = formGroup.querySelector('.mensagem-erro');

    formGroup.classList.remove('erro');
    if (erroElement) {
        erroElement.textContent = '';
    }
}

/**
 * Valida o formulário inteiro
 * Verifica todos os campos obrigatórios e formato de email
 * @returns {boolean} true se o formulário é válido
 */
function validarFormulario() {
    let formularioValido = true;

    // Validar nome
    if (!validarCampoObrigatorio(formInputs.nome.value)) {
        exibirErro(formInputs.nome, 'Por favor, preencha o nome.');
        formularioValido = false;
    } else {
        removerErro(formInputs.nome);
    }

    // Validar email
    if (!validarCampoObrigatorio(formInputs.email.value)) {
        exibirErro(formInputs.email, 'Por favor, preencha o email.');
        formularioValido = false;
    } else if (!validarEmail(formInputs.email.value)) {
        exibirErro(formInputs.email, 'Por favor, insira um email válido (exemplo: seu.email@dominio.com).');
        formularioValido = false;
    } else {
        removerErro(formInputs.email);
    }

    // Validar mensagem
    if (!validarCampoObrigatorio(formInputs.mensagem.value)) {
        exibirErro(formInputs.mensagem, 'Por favor, escreva uma mensagem.');
        formularioValido = false;
    } else {
        removerErro(formInputs.mensagem);
    }

    return formularioValido;
}

// ============================================
// 4. MANIPULAÇÃO DO FORMULÁRIO
// ============================================

/**
 * Limpa todos os campos do formulário
 */
function limparFormulario() {
    formInputs.nome.value = '';
    formInputs.email.value = '';
    formInputs.assunto.value = '';
    formInputs.mensagem.value = '';

    // Remover todos os erros
    document.querySelectorAll('.form-group.erro').forEach(group => {
        group.classList.remove('erro');
    });
}

/**
 * Simula o envio do formulário
 * Valida, limpa os campos e exibe mensagem de sucesso
 */
contatoForm.addEventListener('submit', function (evento) {
    // Previne o comportamento padrão de envio do formulário
    evento.preventDefault();

    console.log('Formulário enviado!');

    // Validar o formulário
    if (validarFormulario()) {
        console.log('✓ Formulário validado com sucesso!');
        console.log('Dados do formulário:');
        console.log('- Nome:', formInputs.nome.value);
        console.log('- Email:', formInputs.email.value);
        console.log('- Assunto:', formInputs.assunto.value);
        console.log('- Mensagem:', formInputs.mensagem.value);

        // Simular delay de envio (como se estivesse enviando para um servidor)
        contatoForm.style.opacity = '0.6';
        contatoForm.style.pointerEvents = 'none';

        setTimeout(() => {
            // Limpar formulário
            limparFormulario();
            contatoForm.style.opacity = '1';
            contatoForm.style.pointerEvents = 'auto';

            // Exibir modal de sucesso
            exibirModalSucesso();
        }, 500);
    } else {
        console.log('✗ Formulário com erros de validação');
    }
});

// ============================================
// 5. MODAL DE CONFIRMAÇÃO
// ============================================

/**
 * Exibe o modal de confirmação de envio bem-sucedido
 */
function exibirModalSucesso() {
    modalConfirmacao.classList.add('ativo');
    console.log('Modal de sucesso exibido');
}

/**
 * Fecha o modal de confirmação
 */
function fecharModal() {
    modalConfirmacao.classList.remove('ativo');
    console.log('Modal fechado');
}

// Fechar modal ao clicar no botão de fechar
btnModalFechar.addEventListener('click', fecharModal);

// Fechar modal ao clicar no X
modalFechar.addEventListener('click', fecharModal);

// Fechar modal ao clicar fora dele
modalConfirmacao.addEventListener('click', function (evento) {
    // Verifica se o clique foi fora do conteúdo do modal
    if (evento.target === modalConfirmacao) {
        fecharModal();
    }
});

// Fechar modal ao pressionar ESC
document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && modalConfirmacao.classList.contains('ativo')) {
        fecharModal();
    }
});

// ============================================
// 6. NAVEGAÇÃO SUAVE POR ÂNCORAS
// ============================================

/**
 * Atualiza o link de navegação ativo baseado na seção visível
 * Utiliza Intersection Observer para detectar qual seção está em view
 */
const sections = document.querySelectorAll('section');
const observerOptions = {
    threshold: 0.3  // Quando 30% da seção está visível
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove classe ativo de todos os links
            navLinks.forEach(link => link.classList.remove('ativo'));

            // Adiciona classe ativo ao link correspondente à seção visível
            const idSecao = entry.target.id;
            const linkAtivo = document.querySelector(`a[href="#${idSecao}"]`);
            if (linkAtivo) {
                linkAtivo.classList.add('ativo');
            }
        }
    });
}, observerOptions);

// Observar todas as seções
sections.forEach(section => {
    observer.observe(section);
});

// ============================================
// 7. VALIDAÇÃO EM TEMPO REAL
// ============================================

/**
 * Remove a mensagem de erro quando o usuário começa a digitar
 * Melhora a experiência do usuário
 */
Object.values(formInputs).forEach(input => {
    if (input) {
        input.addEventListener('input', function () {
            // Se o campo tinha erro, remove ao começar a digitar
            if (this.closest('.form-group').classList.contains('erro')) {
                removerErro(this);
            }
        });
    }
});

// ============================================
// 8. FUNÇÕES UTILITÁRIAS
// ============================================

/**
 * Função para animar scroll suave quando clica em links de âncora
 * (O comportamento está definido no CSS com scroll-behavior: smooth)
 */
function iniciarAnimacoes() {
    console.log('✓ Portfólio carregado com sucesso!');
    console.log('Funcionalidades ativas:');
    console.log('- Menu responsivo (mobile)');
    console.log('- Tema claro/escuro');
    console.log('- Validação de formulário');
    console.log('- Navegação suave por âncoras');
}

// ============================================
// 9. INICIALIZAÇÃO DA PÁGINA
// ============================================

/**
 * Executa quando o DOM está completamente carregado
 */
document.addEventListener('DOMContentLoaded', function () {
    iniciarAnimacoes();
});

// Log de inicialização no console
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #2563eb; font-size: 14px;');
console.log('%cPortfólio Online - Felipe Bastos', 'color: #2563eb; font-size: 14px; font-weight: bold;');
console.log('%cDesenvolvido com HTML5, CSS3 e JavaScript', 'color: #64748b; font-size: 12px;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #2563eb; font-size: 14px;');
