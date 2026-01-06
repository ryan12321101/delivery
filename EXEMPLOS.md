# 🎨 Exemplos de Personalização

## 🍔 Adicionar Novo Produto

Abra `js/products.js` e adicione ao array:

```javascript
{
    id: 13, // Próximo ID disponível
    name: "X-Picanha Premium",
    description: "Hambúrguer de picanha, queijo provolone, cebola caramelizada",
    price: 42.90,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop"
}
```

## 🎨 Mudar Esquema de Cores

### Tema Azul e Branco
```css
/* css/style.css - linhas 13-15 */
--primary-color: #2563EB;
--primary-dark: #1E40AF;
--primary-light: #3B82F6;
```

### Tema Verde e Branco
```css
--primary-color: #10B981;
--primary-dark: #059669;
--primary-light: #34D399;
```

### Tema Laranja e Preto
```css
--primary-color: #F97316;
--primary-dark: #EA580C;
--primary-light: #FB923C;
```

## 📝 Personalizar Mensagem do WhatsApp

Edite a função `generateWhatsAppMessage()` em `js/payment.js`:

```javascript
// Adicionar campo de observações
message += `📝 *Observações:* ${customerData.notes}\n`;

// Adicionar tempo estimado
message += `⏰ *Tempo estimado:* 30-45 minutos\n`;

// Adicionar promoção
message += `🎉 *Promoção:* Ganhe 10% de desconto no próximo pedido!\n`;
```

## 🎯 Adicionar Taxa de Entrega

No arquivo `js/cart.js`, modifique a função `getCartTotal()`:

```javascript
function getCartTotal() {
    const TAXA_ENTREGA = 5.00; // R$ 5,00 de taxa
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    return subtotal + TAXA_ENTREGA;
}

// Exibir separadamente
function getSubtotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getDeliveryFee() {
    return 5.00;
}
```

## 🕐 Horário de Funcionamento

Adicione no `index.html` após o hero:

```html
<section class="hours-section">
    <div class="container">
        <div class="hours-card">
            <i class="fas fa-clock"></i>
            <div>
                <h3>Horário de Funcionamento</h3>
                <p>Seg-Dom: 11h às 23h</p>
            </div>
        </div>
    </div>
</section>
```

E o CSS em `css/style.css`:

```css
.hours-section {
    background: var(--primary-color);
    color: white;
    padding: 20px 0;
}

.hours-card {
    display: flex;
    align-items: center;
    gap: 16px;
    justify-content: center;
}

.hours-card i {
    font-size: 32px;
}
```

## 🏷️ Adicionar Categorias

Modifique `js/products.js`:

```javascript
{
    id: 1,
    name: "X-Bacon Clássico",
    description: "...",
    price: 28.90,
    image: "...",
    category: "lanches" // NOVO
}
```

Adicione filtro em `js/main.js`:

```javascript
function filterByCategory(category) {
    const filtered = category === 'todos' 
        ? products 
        : products.filter(p => p.category === category);
    renderProducts(filtered);
}
```

## 🎁 Sistema de Cupons

Adicione no checkout (`js/checkout.js`):

```javascript
const CUPONS = {
    'PRIMEIRA': 0.10, // 10% desconto
    'CLIENTE10': 0.10,
    'FIDELIDADE': 0.15
};

function applyCoupon(code) {
    const discount = CUPONS[code.toUpperCase()];
    if (discount) {
        const total = getCartTotal();
        return total * (1 - discount);
    }
    return null;
}
```

## 📍 Adicionar Endereço da Loja

No rodapé do `index.html`:

```html
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-info">
                <h3>📍 Onde Estamos</h3>
                <p>Rua das Delícias, 123 - Centro</p>
                <p>São Paulo - SP</p>
                <p>📱 (11) 98765-4321</p>
            </div>
            <div class="footer-social">
                <h3>📱 Redes Sociais</h3>
                <a href="#"><i class="fab fa-instagram"></i> Instagram</a>
                <a href="#"><i class="fab fa-facebook"></i> Facebook</a>
            </div>
        </div>
    </div>
</footer>
```

## 🌟 Adicionar Avaliações

Adicione estrelas nos produtos:

```javascript
{
    id: 1,
    name: "X-Bacon Clássico",
    description: "...",
    price: 28.90,
    image: "...",
    rating: 4.8, // NOVO
    reviews: 156 // NOVO
}
```

Exiba no card do produto:

```html
<div class="product-rating">
    <i class="fas fa-star"></i>
    <span>${product.rating}</span>
    <small>(${product.reviews})</small>
</div>
```

## 💼 Modo Empresa (Pedidos Grandes)

Adicione opção para pedidos corporativos:

```javascript
// Detectar se carrinho tem mais de 10 itens
if (getTotalItems() >= 10) {
    showToast('Pedido grande? Temos condições especiais para empresas!');
}
```

---

**Use estes exemplos para personalizar seu site! 🚀**
