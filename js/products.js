// Produtos da lanchonete
const products = [
    {
        id: 1,
        name: "X-Bacon Clássico",
        description: "Hambúrguer artesanal, queijo, bacon, alface, tomate e molho especial",
        price: 28.90,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "X-Tudo Supreme",
        description: "O mais completo! Duplo hambúrguer, bacon, queijo, ovo, salada completa",
        price: 35.90,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "X-Salada Light",
        description: "Hambúrguer grelhado, queijo branco, alface, tomate, cebola e molho fit",
        price: 24.90,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Cheese Burger Duplo",
        description: "Dois hambúrgueres suculentos com duplo queijo derretido",
        price: 32.90,
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Chicken Burger",
        description: "Frango empanado crocante, queijo, alface, tomate e maionese especial",
        price: 26.90,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Vegetariano Delux",
        description: "Hambúrguer de grão de bico, queijo, rúcula, tomate seco e pesto",
        price: 27.90,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Batata Frita G",
        description: "Porção grande de batatas fritas crocantes com molhos à escolha",
        price: 18.90,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Onion Rings",
        description: "Anéis de cebola empanados e crocantes - 15 unidades",
        price: 16.90,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop"
    },
    {
        id: 9,
        name: "Refrigerante 2L",
        description: "Coca-Cola, Guaraná, Fanta ou Sprite - 2 litros gelado",
        price: 12.90,
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Milkshake de Ovomaltine",
        description: "Milkshake cremoso com Ovomaltine e chantilly - 500ml",
        price: 19.90,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop"
    },
    {
        id: 11,
        name: "Nuggets 10un",
        description: "10 nuggets de frango crocantes com molhos barbecue e mostarda",
        price: 22.90,
        image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=400&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Hot Dog Completo",
        description: "Salsicha especial, purê, batata palha, milho, ervilha e molhos",
        price: 15.90,
        image: "https://images.unsplash.com/photo-1612392062798-2dbae36d3d5e?w=400&h=300&fit=crop"
    }
];

// Renderizar produtos na página
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                        Adicionar
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', renderProducts);
