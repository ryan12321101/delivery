// Arquivo principal - inicializações e funções utilitárias

// Smooth scroll para navegação
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Prevenir scroll quando modal está aberto
function preventBodyScroll() {
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
}

// Restaurar scroll quando modal fecha
function restoreBodyScroll() {
    const scrollY = document.body.style.top;
    document.body.style.position = '';
    document.body.style.top = '';
    window.scrollTo(0, parseInt(scrollY || '0') * -1);
}

// Detectar clique fora de elemento
function clickOutside(element, callback) {
    document.addEventListener('click', (e) => {
        if (!element.contains(e.target)) {
            callback();
        }
    });
}

// Formatar moeda para exibição
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validar telefone brasileiro
function validatePhone(phone) {
    const numbers = phone.replace(/\D/g, '');
    return numbers.length === 10 || numbers.length === 11;
}

// Animação de entrada para elementos
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => observer.observe(element));
}

// Debounce para otimizar performance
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

// Throttle para otimizar performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Copiar texto para clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copiado para área de transferência!');
        return true;
    } catch (err) {
        console.error('Erro ao copiar:', err);
        return false;
    }
}

// Detectar dispositivo móvel
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Obter horário de funcionamento
function getBusinessHours() {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    
    // Exemplo: Aberto das 11h às 23h, todos os dias
    const isOpen = hour >= 11 && hour < 23;
    
    return {
        isOpen,
        message: isOpen ? 'Estamos abertos!' : 'Estamos fechados no momento.'
    };
}

// Log para debug (apenas em desenvolvimento)
function debugLog(...args) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('[DEBUG]', ...args);
    }
}

// Inicialização quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    debugLog('Site de delivery inicializado!');
    debugLog('Carrinho carregado:', cart);
    
    // Verificar se há mensagens de query string
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get('message');
    if (message) {
        showToast(decodeURIComponent(message));
    }
    
    // Adicionar classe de dispositivo móvel
    if (isMobile()) {
        document.body.classList.add('mobile-device');
    }
    
    // Log de horário de funcionamento
    const businessHours = getBusinessHours();
    debugLog('Status da loja:', businessHours.message);
    
    // Prevenção de zoom duplo-toque em iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (event) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
});

// Service Worker para PWA (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Descomente para ativar PWA
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => debugLog('Service Worker registrado:', reg))
        //     .catch(err => debugLog('Erro ao registrar Service Worker:', err));
    });
}

// Tratamento de erros global
window.addEventListener('error', (event) => {
    debugLog('Erro capturado:', event.error);
});

// Tratamento de promessas rejeitadas
window.addEventListener('unhandledrejection', (event) => {
    debugLog('Promise rejeitada:', event.reason);
});

// Exportar funções úteis para uso global
window.appUtils = {
    formatCurrency,
    validateEmail,
    validatePhone,
    copyToClipboard,
    isMobile,
    getBusinessHours,
    debounce,
    throttle
};

debugLog('Utils disponíveis:', Object.keys(window.appUtils));
