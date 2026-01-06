// Número do WhatsApp da lanchonete (substitua pelo número real)
const WHATSAPP_NUMBER = '5511999999999'; // Formato: 55 + DDD + número

// Timer do PIX
let pixTimer = null;
let pixTimeRemaining = 600; // 10 minutos em segundos

// Abrir modal de pagamento
function openPaymentModal() {
    document.getElementById('paymentModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Fechar modal de pagamento
function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Abrir modal PIX
function openPixModal() {
    document.getElementById('pixModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Gerar QR Code
    generatePixQRCode();
    
    // Iniciar timer
    startPixTimer();
    
    // Atualizar valor
    const total = getCartTotal();
    document.getElementById('pixAmount').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Fechar modal PIX
function closePixModal() {
    document.getElementById('pixModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Parar timer
    if (pixTimer) {
        clearInterval(pixTimer);
        pixTimer = null;
    }
}

// Gerar QR Code PIX
function generatePixQRCode() {
    const qrcodeContainer = document.getElementById('qrcodeContainer');
    qrcodeContainer.innerHTML = ''; // Limpar QR Code anterior
    
    const total = getCartTotal();
    const pixData = `00020126580014BR.GOV.BCB.PIX0136${generateRandomKey()}520400005303986540${total.toFixed(2)}5802BR5925DELICIAS DA HORA LANCHES6009SAO PAULO62070503***6304`;
    
    new QRCode(qrcodeContainer, {
        text: pixData,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
    });
}

// Gerar chave PIX aleatória (simulação)
function generateRandomKey() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Iniciar timer do PIX
function startPixTimer() {
    pixTimeRemaining = 600; // Reset para 10 minutos
    updatePixTimerDisplay();
    
    pixTimer = setInterval(() => {
        pixTimeRemaining--;
        updatePixTimerDisplay();
        
        if (pixTimeRemaining <= 0) {
            clearInterval(pixTimer);
            showToast('QR Code expirado! Gere um novo.');
            closePixModal();
            openPaymentModal();
        }
    }, 1000);
}

// Atualizar display do timer
function updatePixTimerDisplay() {
    const minutes = Math.floor(pixTimeRemaining / 60);
    const seconds = pixTimeRemaining % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('pixTimer').textContent = display;
}

// Gerar mensagem para WhatsApp
function generateWhatsAppMessage(paymentMethod) {
    const total = getCartTotal();
    
    let message = `🍔 *NOVO PEDIDO - DELÍCIAS DA HORA*\n\n`;
    message += `👤 *Cliente:* ${customerData.name}\n`;
    message += `📱 *Telefone:* ${customerData.phone}\n`;
    message += `📍 *Endereço:* ${customerData.address}\n`;
    
    if (customerData.complement) {
        message += `🏠 *Complemento:* ${customerData.complement}\n`;
    }
    
    message += `\n━━━━━━━━━━━━━━━━━━\n`;
    message += `🛒 *ITENS DO PEDIDO:*\n\n`;
    
    cart.forEach(item => {
        message += `▪️ ${item.quantity}x ${item.name}\n`;
        message += `   R$ ${item.price.toFixed(2).replace('.', ',')} cada = R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n\n`;
    });
    
    message += `━━━━━━━━━━━━━━━━━━\n`;
    message += `💰 *TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n`;
    message += `━━━━━━━━━━━━━━━━━━\n\n`;
    
    if (paymentMethod === 'pix') {
        message += `💳 *Forma de Pagamento:* PIX\n`;
        message += `✅ *Status:* Pagamento confirmado\n\n`;
    } else {
        message += `💵 *Forma de Pagamento:* DINHEIRO\n`;
        message += `📦 *Status:* Pagamento na entrega\n\n`;
    }
    
    message += `Obrigado pela preferência! 😊`;
    
    return encodeURIComponent(message);
}

// Enviar pedido para WhatsApp
function sendToWhatsApp(paymentMethod) {
    const message = generateWhatsAppMessage(paymentMethod);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    
    // Mostrar modal de sucesso
    showSuccessModal();
    
    // Aguardar animação e redirecionar
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        
        // Limpar carrinho e dados
        cart = [];
        customerData = {};
        saveCart();
        updateCartUI();
        
        // Fechar todos os modais
        closeSuccessModal();
        closePixModal();
        closePaymentModal();
        closeCheckoutModal();
        
        // Limpar formulário
        document.getElementById('checkoutForm').reset();
    }, 2000);
}

// Mostrar modal de sucesso
function showSuccessModal() {
    document.getElementById('successModal').classList.add('active');
}

// Fechar modal de sucesso
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event listeners para pagamento
document.addEventListener('DOMContentLoaded', () => {
    // Fechar modais
    document.getElementById('closePaymentModal').addEventListener('click', closePaymentModal);
    document.getElementById('closePixModal').addEventListener('click', closePixModal);
    
    // Fechar ao clicar fora
    document.getElementById('paymentModal').addEventListener('click', (e) => {
        if (e.target.id === 'paymentModal') {
            closePaymentModal();
        }
    });
    
    document.getElementById('pixModal').addEventListener('click', (e) => {
        if (e.target.id === 'pixModal') {
            closePixModal();
        }
    });
    
    // Opção pagamento em dinheiro
    document.getElementById('paymentCash').addEventListener('click', () => {
        closePaymentModal();
        sendToWhatsApp('cash');
    });
    
    // Opção pagamento PIX
    document.getElementById('paymentPix').addEventListener('click', () => {
        closePaymentModal();
        openPixModal();
    });
    
    // Confirmar pagamento PIX
    document.getElementById('pixConfirmButton').addEventListener('click', () => {
        closePixModal();
        sendToWhatsApp('pix');
    });
});
