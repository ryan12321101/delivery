// Dados do cliente
let customerData = {
    name: '',
    phone: '',
    address: '',
    complement: ''
};

// Abrir modal de checkout
function openCheckoutModal() {
    document.getElementById('checkoutModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    updateCheckoutSummary();
}

// Fechar modal de checkout
function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Atualizar resumo do pedido no checkout
function updateCheckoutSummary() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    checkoutItems.innerHTML = '';
    cart.forEach(item => {
        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'checkout-item';
        checkoutItem.innerHTML = `
            <div>
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-qty">${item.quantity}x R$ ${item.price.toFixed(2).replace('.', ',')}</div>
            </div>
            <div class="checkout-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</div>
        `;
        checkoutItems.appendChild(checkoutItem);
    });
    
    const total = getCartTotal();
    checkoutTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Formatar telefone
function formatPhone(value) {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 10) {
        return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

// Validar formulário de checkout
function validateCheckoutForm() {
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    
    if (!name) {
        showToast('Por favor, digite seu nome!');
        return false;
    }
    
    if (!phone || phone.length < 14) {
        showToast('Por favor, digite um telefone válido!');
        return false;
    }
    
    if (!address) {
        showToast('Por favor, digite seu endereço!');
        return false;
    }
    
    return true;
}

// Event listeners para checkout
document.addEventListener('DOMContentLoaded', () => {
    // Fechar modal de checkout
    document.getElementById('closeCheckoutModal').addEventListener('click', closeCheckoutModal);
    
    // Fechar ao clicar fora
    document.getElementById('checkoutModal').addEventListener('click', (e) => {
        if (e.target.id === 'checkoutModal') {
            closeCheckoutModal();
        }
    });
    
    // Formatar telefone enquanto digita
    const phoneInput = document.getElementById('customerPhone');
    phoneInput.addEventListener('input', (e) => {
        e.target.value = formatPhone(e.target.value);
    });
    
    // Submit do formulário
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateCheckoutForm()) {
            return;
        }
        
        // Salvar dados do cliente
        customerData = {
            name: document.getElementById('customerName').value.trim(),
            phone: document.getElementById('customerPhone').value.trim(),
            address: document.getElementById('customerAddress').value.trim(),
            complement: document.getElementById('customerComplement').value.trim()
        };
        
        // Ir para seleção de pagamento
        closeCheckoutModal();
        openPaymentModal();
    });
});
