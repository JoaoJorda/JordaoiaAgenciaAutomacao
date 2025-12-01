// Antifraude Online - Main JavaScript
// Funcionalidades interativas do site

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initFAQAccordion();
    initChatModal();
    initSmoothScroll();
    initButtonActions();
});

/**
 * Inicializa o menu móvel
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Fechar menu ao clicar em um link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}

/**
 * Inicializa o accordion de FAQ
 */
function initFAQAccordion() {
    const faqToggles = document.querySelectorAll('.faq-toggle');
    
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const content = this.parentElement.querySelector('.faq-content');
            const icon = this.querySelector('span:last-child');
            
            // Toggle visibility
            const isHidden = content.classList.contains('hidden');
            
            // Fechar todos os outros
            document.querySelectorAll('.faq-content').forEach(c => {
                c.classList.add('hidden');
            });
            document.querySelectorAll('.faq-toggle span:last-child').forEach(s => {
                s.textContent = '+';
            });
            
            // Abrir o atual
            if (isHidden) {
                content.classList.remove('hidden');
                icon.textContent = '−';
            }
        });
    });
}

/**
 * Inicializa o modal de chat
 */
function initChatModal() {
    const chatBtn = document.getElementById('chat-btn');
    const chatModal = document.getElementById('chat-modal');
    const closeChatBtn = document.getElementById('close-chat-btn');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    
    if (chatBtn && chatModal) {
        // Abrir chat
        chatBtn.addEventListener('click', function() {
            chatModal.classList.remove('hidden');
            chatBtn.classList.add('hidden');
            chatInput.focus();
        });
        
        // Fechar chat
        closeChatBtn.addEventListener('click', function() {
            chatModal.classList.add('hidden');
            chatBtn.classList.remove('hidden');
        });
        
        // Enviar mensagem
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const message = chatInput.value.trim();
            if (message === '') return;
            
            // Adicionar mensagem do usuário
            addChatMessage(message, 'user');
            chatInput.value = '';
            
            // Simular resposta do assistente
            setTimeout(() => {
                const response = getAIResponse(message);
                addChatMessage(response, 'assistant');
            }, 500);
        });
    }
}

/**
 * Adiciona uma mensagem ao chat
 */
function addChatMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    
    if (sender === 'user') {
        messageDiv.className = 'flex justify-end';
        messageDiv.innerHTML = `
            <div class="p-3 rounded-2xl max-w-xs md:max-w-sm bg-blue-600 text-white rounded-br-none">
                <p class="text-sm">${escapeHtml(text)}</p>
            </div>
        `;
    } else {
        messageDiv.className = 'flex justify-start';
        messageDiv.innerHTML = `
            <div class="p-3 rounded-2xl max-w-xs md:max-w-sm bg-gray-700 text-slate-200 rounded-bl-none">
                <p class="text-sm">${escapeHtml(text)}</p>
            </div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.parentElement.scrollTop = chatMessages.parentElement.scrollHeight;
}

/**
 * Gera uma resposta do assistente IA
 */
function getAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Respostas predefinidas
    const responses = {
        'preço|valor|custa|costo': 'Oferecemos um plano Essencial com 14 dias grátis de teste. Após esse período, será cobrado R$ 47,90 por mês. Sem taxa de cancelamento!',
        'como funciona|funciona': 'O Antifraude Online funciona em 3 passos: 1) Cadastro e Configuração, 2) Denúncia Simplificada, 3) Análise de IA e Ação Imediata. Quer saber mais sobre algum passo?',
        'fraude|phishing|segurança': 'Nossa plataforma protege contra phishing, uso indevido de marca, perfis falsos em redes sociais, pirataria de conteúdo digital e outros tipos de fraudes online.',
        'teste|grátis|trial': 'Sim! Oferecemos 14 dias grátis para você testar todos os recursos do nosso plano Essencial. Sem necessidade de cartão de crédito!',
        'suporte|ajuda|help': 'Nossa equipe de especialistas está pronta para ajudar! Você pode enviar um email para suporte@antifraudeonline.com.br ou entrar em contato via WhatsApp.',
        'benefícios|vantagens': 'Nossos principais benefícios são: Proteção em Tempo Real, Inteligência Artificial avançada, Resposta Rápida, Relatórios Detalhados, Segurança Garantida e Saúde do Negócio.',
        'contato|email|telefone': 'Você pode nos contatar através do email: suporte@antifraudeonline.com.br. Também oferecemos suporte via WhatsApp com nosso agente de IA especializado.',
    };
    
    // Procurar por palavras-chave
    for (const [key, response] of Object.entries(responses)) {
        const keywords = key.split('|');
        if (keywords.some(keyword => lowerMessage.includes(keyword))) {
            return response;
        }
    }
    
    // Resposta padrão
    return 'Obrigado pela sua pergunta! Para mais informações específicas, por favor entre em contato com nossa equipe através do email suporte@antifraudeonline.com.br ou via WhatsApp.';
}

/**
 * Escapa caracteres HTML para evitar XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Inicializa scroll suave para links internos
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Inicializa ações dos botões
 */
function initButtonActions() {
    // Botões "Comece a Proteger Agora"
    const ctaButtons = document.querySelectorAll('button:not(#mobile-menu-btn):not(#chat-btn):not(#close-chat-btn):not([type="submit"])');
    
    ctaButtons.forEach(button => {
        if (button.textContent.includes('Comece a Proteger Agora') || 
            button.textContent.includes('Começar Agora') ||
            button.textContent.includes('TESTE GRÁTIS')) {
            button.addEventListener('click', function() {
                // Redirecionar para página de cadastro ou abrir modal
                alert('Redirecionando para página de cadastro...');
                // window.location.href = '/signup';
            });
        }
    });
}

/**
 * Utilitários
 */

// Detectar se o usuário prefere tema escuro (já está implementado no CSS)
function detectDarkMode() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

// Função para adicionar classe de carregamento
function setLoading(element, isLoading) {
    if (isLoading) {
        element.classList.add('opacity-50', 'pointer-events-none');
    } else {
        element.classList.remove('opacity-50', 'pointer-events-none');
    }
}

// Função para validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Função para debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Log de inicialização
console.log('Antifraude Online - Site carregado com sucesso!');
