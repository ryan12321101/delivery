# 🍔 Delícias da Hora - Site de Delivery de Lanches

![Status](https://img.shields.io/badge/status-ativo-success.svg)
![Versão](https://img.shields.io/badge/versão-1.0.0-blue.svg)
![Licença](https://img.shields.io/badge/licença-MIT-green.svg)

Site de delivery profissional para lanchonete, com design moderno inspirado no iFood, desenvolvido com HTML5, CSS3 e JavaScript puro.

## 🎯 Características Principais

### ✨ Design Profissional
- **Cores**: Vermelho (#E71D36) e Branco - visual impactante e confiável
- **Layout responsivo**: 100% funcional em mobile e desktop
- **Grid de produtos**: Sempre 3 produtos por fileira (mobile e desktop)
- **Animações suaves**: Feedback visual em todas as interações
- **Fonte moderna**: Google Fonts (Poppins)
- **Ícones profissionais**: Font Awesome 6

### 🛒 Sistema de Carrinho Completo
- Adicionar produtos com animação
- Aumentar/diminuir quantidade
- Remover itens
- Cálculo automático de totais
- Badge com número de itens
- Persistência em localStorage
- Modal interativo e intuitivo

### 📋 Checkout Inteligente
- Formulário de dados do cliente
- Validação em tempo real
- Máscara automática de telefone
- Resumo do pedido
- Interface clara e organizada

### 💳 Pagamento Flexível

#### Dinheiro
- Redirecionamento direto para WhatsApp
- Mensagem formatada automaticamente
- Pagamento na entrega

#### PIX
- Geração de QR Code dinâmico
- Contador de 10 minutos
- Instruções claras de pagamento
- Expiração automática do QR Code
- Confirmação e envio para WhatsApp

### 📱 Integração WhatsApp
- Mensagens profissionais e formatadas
- Dados completos do pedido:
  - Nome do cliente
  - Telefone/WhatsApp
  - Endereço completo com complemento
  - Lista detalhada de produtos
  - Quantidades e valores
  - Total do pedido
  - Forma de pagamento escolhida
- Redirecionamento automático
- Limpeza do carrinho após envio

## 📁 Estrutura do Projeto

```
delivery-lanchonete/
│
├── index.html              # Página principal
│
├── css/
│   └── style.css          # Estilos completos (responsivo)
│
├── js/
│   ├── products.js        # Catálogo de produtos
│   ├── cart.js            # Sistema de carrinho
│   ├── checkout.js        # Formulário e validações
│   ├── payment.js         # Pagamento e WhatsApp
│   └── main.js            # Funções utilitárias
│
└── README.md              # Esta documentação
```

## 🚀 Como Usar

### 1. Configuração Inicial

Abra o arquivo `js/payment.js` e configure o número do WhatsApp da lanchonete:

```javascript
const WHATSAPP_NUMBER = '5511999999999'; // Substitua pelo seu número
// Formato: 55 (Brasil) + DDD + Número
// Exemplo: 5511987654321
```

### 2. Personalização dos Produtos

Edite o arquivo `js/products.js` para adicionar/editar produtos:

```javascript
{
    id: 1,
    name: "Nome do Produto",
    description: "Descrição curta e atrativa",
    price: 29.90,
    image: "URL_da_imagem"
}
```

**Dica**: Use imagens de alta qualidade do Unsplash ou serviços similares.

### 3. Customização Visual

No arquivo `css/style.css`, ajuste as cores principais:

```css
:root {
    --primary-color: #E71D36;      /* Cor principal */
    --primary-dark: #C21028;        /* Cor escura */
    --primary-light: #FF2D4A;       /* Cor clara */
}
```

### 4. Deploy

Para colocar o site no ar, utilize a **aba Publish** da plataforma ou faça upload dos arquivos para:
- GitHub Pages
- Netlify
- Vercel
- Ou qualquer servidor web

## 📱 Funcionalidades Detalhadas

### Fluxo do Pedido

1. **Cliente navega** pelos produtos na página inicial
2. **Adiciona produtos** ao carrinho (com animação de confirmação)
3. **Abre o carrinho** e revisa os itens
4. **Clica em "Finalizar Pedido"**
5. **Preenche o formulário** com dados pessoais e endereço
6. **Escolhe forma de pagamento**:
   - **Dinheiro**: Enviado direto para WhatsApp
   - **PIX**: Gera QR Code, aguarda 10min, confirma e envia
7. **Redirecionado para WhatsApp** com mensagem formatada
8. **Confirmação visual** e limpeza do carrinho

### Responsividade

#### Desktop (> 768px)
- Layout amplo com 3 produtos por linha
- Modais centralizados
- Espaçamento confortável
- Imagens em alta resolução

#### Mobile (≤ 768px)
- Layout otimizado com 3 produtos por linha
- Touch targets ampliados
- Modais em tela cheia
- Fonte redimensionada
- Botões maiores para facilitar cliques

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Vermelho Principal | `#E71D36` | Botões, preços, destaques |
| Vermelho Escuro | `#C21028` | Hover, gradientes |
| Branco | `#FFFFFF` | Fundo, textos em vermelho |
| Cinza Escuro | `#2D2D2D` | Textos principais |
| Cinza Médio | `#6B6B6B` | Textos secundários |
| Cinza Claro | `#F8F8F8` | Backgrounds |
| Verde Sucesso | `#00D68F` | Confirmações, badge |

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Flexbox, Grid, Animações, Variáveis CSS
- **JavaScript ES6+**: Modules, Arrow Functions, Template Literals
- **Font Awesome 6**: Ícones profissionais
- **Google Fonts**: Tipografia Poppins
- **QRCode.js**: Geração de QR Codes para PIX
- **LocalStorage API**: Persistência do carrinho

## ⚡ Performance

- **Carregamento rápido**: CSS e JS otimizados
- **Imagens otimizadas**: Lazy loading via Unsplash
- **CDN**: Bibliotecas carregadas de CDN confiável
- **Sem dependências pesadas**: Zero frameworks
- **Mobile-first**: Performance otimizada para dispositivos móveis

## 🔒 Segurança e Privacidade

- **Dados locais**: Carrinho armazenado apenas no navegador do usuário
- **Sem backend**: Não há servidor para armazenar dados
- **WhatsApp criptografado**: Comunicação via WhatsApp E2E
- **Sem coleta de dados**: Nenhum dado é enviado para terceiros

## 📊 Dados dos Produtos

### Produtos Pré-configurados (12 itens)

1. **X-Bacon Clássico** - R$ 28,90
2. **X-Tudo Supreme** - R$ 35,90
3. **X-Salada Light** - R$ 24,90
4. **Cheese Burger Duplo** - R$ 32,90
5. **Chicken Burger** - R$ 26,90
6. **Vegetariano Delux** - R$ 27,90
7. **Batata Frita G** - R$ 18,90
8. **Onion Rings** - R$ 16,90
9. **Refrigerante 2L** - R$ 12,90
10. **Milkshake de Ovomaltine** - R$ 19,90
11. **Nuggets 10un** - R$ 22,90
12. **Hot Dog Completo** - R$ 15,90

## 🎯 Próximas Melhorias Sugeridas

- [ ] Adicionar categorias de produtos (Lanches, Bebidas, Porções)
- [ ] Implementar filtro de busca
- [ ] Adicionar campo de cupom de desconto
- [ ] Criar sistema de favoritos
- [ ] Adicionar taxa de entrega por região
- [ ] Implementar modo escuro
- [ ] Adicionar avaliação de produtos
- [ ] Criar histórico de pedidos (com backend)
- [ ] Integrar com API de pagamento real
- [ ] Adicionar rastreamento de pedido

## 📞 Suporte e Personalização

### Como Personalizar

**Nome da Lanchonete**: Altere em `index.html`
```html
<h1>Delícias da Hora</h1> <!-- Linha 14 -->
```

**Número do WhatsApp**: Altere em `js/payment.js`
```javascript
const WHATSAPP_NUMBER = '5511999999999'; // Linha 2
```

**Produtos**: Edite o array em `js/products.js`

**Cores**: Modifique as variáveis CSS em `css/style.css`

## 📄 Licença

Este projeto está sob a licença MIT. Você pode usar, modificar e distribuir livremente.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Otimizar o código

## 🌟 Créditos

- **Imagens**: Unsplash (photos by various artists)
- **Ícones**: Font Awesome
- **Fontes**: Google Fonts (Poppins)
- **QR Code**: QRCode.js Library

---

**Desenvolvido com ❤️ para lanchonetes que querem crescer no digital**

Para deploy do site, utilize a **aba Publish** desta plataforma! 🚀
