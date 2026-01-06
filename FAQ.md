# ❓ Perguntas Frequentes (FAQ)

## 🚀 Instalação e Configuração

### Como configurar o número do WhatsApp?
Abra o arquivo `js/payment.js` e altere a linha 2:
```javascript
const WHATSAPP_NUMBER = '5511999999999';
```
Use o formato: 55 (Brasil) + DDD + Número (sem espaços ou caracteres especiais)

### O site funciona sem internet?
Não. O site precisa de conexão para:
- Carregar imagens dos produtos
- Gerar QR Code PIX
- Abrir o WhatsApp
- Carregar bibliotecas (Font Awesome, QRCode.js)

### Posso usar em domínio próprio?
Sim! Faça upload de todos os arquivos para seu servidor ou use a aba Publish desta plataforma.

---

## 💳 Pagamentos

### O PIX é real ou simulado?
O QR Code gerado é simulado para demonstração. Para usar PIX real, você precisa:
1. Contratar gateway de pagamento (Mercado Pago, PagSeguro, etc)
2. Integrar a API deles no código
3. Isso requer conhecimento técnico adicional

### Como aceitar cartão de crédito?
Este site aceita apenas Dinheiro e PIX (simulado). Para cartão:
- Integre com Mercado Pago API
- Use Stripe ou PagSeguro
- Considere plataformas como iFood, Rappi

### Posso adicionar outras formas de pagamento?
Sim! Edite `js/payment.js` e adicione novas opções no modal de pagamento.

---

## 🛒 Carrinho e Produtos

### Como adicionar mais produtos?
Edite `js/products.js` e adicione novos objetos ao array:
```javascript
{
    id: 13,
    name: "Seu Produto",
    description: "Descrição aqui",
    price: 29.90,
    image: "URL_da_imagem"
}
```

### As imagens ficam salvas onde?
As imagens atuais são carregadas do Unsplash (online). Você pode:
- Continuar usando URLs do Unsplash
- Usar seu próprio servidor de imagens
- Usar serviços como Imgur ou Cloudinary

### Tem limite de produtos?
Não há limite técnico, mas recomendamos:
- Máximo 50 produtos para melhor performance
- Organize em categorias se tiver muitos

### O carrinho fica salvo se fechar o navegador?
Sim! O carrinho usa localStorage e permanece salvo no navegador do cliente.

---

## 📱 Mobile e Responsividade

### Funciona em iPhone?
Sim! O site é 100% responsivo e funciona em:
- iPhone (iOS Safari)
- Android (Chrome, Samsung Internet)
- iPad e tablets
- Desktop (todos os navegadores)

### Os produtos aparecem em 3 colunas no celular?
Sim! O layout mantém 3 produtos por linha tanto em mobile quanto desktop, conforme solicitado.

### O WhatsApp abre no app ou navegador?
- **Mobile**: Abre direto no app do WhatsApp
- **Desktop**: Abre o WhatsApp Web ou desktop app

---

## 🔧 Personalização

### Como mudar as cores?
Edite `css/style.css` nas linhas 13-15:
```css
--primary-color: #E71D36;  /* Sua cor aqui */
```

### Como mudar o nome da lanchonete?
Edite `index.html` linha 14:
```html
<h1>SEU NOME AQUI</h1>
```

### Posso adicionar logo própria?
Sim! Substitua o ícone do Font Awesome por uma tag `<img>`:
```html
<img src="seu-logo.png" alt="Logo" class="logo-img">
```

---

## 🐛 Problemas Comuns

### Os produtos não aparecem
**Soluções:**
1. Abra o Console (F12) e veja se há erros
2. Verifique se `js/products.js` está correto
3. Limpe o cache do navegador (Ctrl+Shift+R)

### O carrinho não funciona
**Soluções:**
1. Verifique se JavaScript está habilitado
2. Limpe o localStorage: Console → `localStorage.clear()`
3. Teste em navegador diferente

### WhatsApp não abre
**Soluções:**
1. Verifique o formato do número: 5511999999999
2. Teste se o número existe no WhatsApp
3. Verifique se há popup blocker ativo

### Layout está quebrado
**Soluções:**
1. Limpe o cache do navegador
2. Verifique se `css/style.css` carregou
3. Teste em modo anônimo/privado

### QR Code não aparece
**Soluções:**
1. Verifique conexão com internet
2. Veja se a biblioteca QRCode.js carregou (F12 → Network)
3. Tente em outro navegador

---

## 📊 Análise e Dados

### Como saber quantas pessoas acessam?
Use ferramentas gratuitas:
- Google Analytics
- Microsoft Clarity
- Hotjar (heatmaps)

### Como rastrear conversões?
- Conte os pedidos no WhatsApp
- Use Google Analytics Events
- Implemente UTM nos links de compartilhamento

### Posso ver quais produtos vendem mais?
Não automaticamente. Você precisa:
- Anotar manualmente os pedidos
- Ou integrar com backend e banco de dados
- Ou usar planilhas Google Sheets

---

## 🔐 Segurança

### Os dados dos clientes ficam salvos?
**Não!** Tudo é processado no navegador do cliente:
- Carrinho → localStorage do navegador
- Dados → Enviados direto para WhatsApp
- Nenhum dado passa por servidor

### É seguro para os clientes?
Sim! O site:
- Não coleta dados pessoais
- Não armazena informações de pagamento
- Usa HTTPS (se publicado com SSL)
- Comunicação via WhatsApp E2E

### Preciso de certificado SSL?
- **Desenvolvimento local**: Não
- **Produção online**: Sim, recomendado
- A maioria dos serviços (Netlify, Vercel) já inclui SSL grátis

---

## 💼 Negócio

### Posso vender este código?
Depende da sua situação. Consulte a licença do projeto.

### Posso usar para cliente?
Sim! Você pode personalizar e usar comercialmente.

### Preciso pagar algo?
Não há custos com:
- O código (é gratuito)
- Bibliotecas usadas (CDN gratuito)
- Hospedagem básica (GitHub Pages é grátis)

Possíveis custos:
- Domínio próprio (~R$ 40/ano)
- Hospedagem premium (opcional)
- Gateway de pagamento real (taxas por transação)

---

## 🆘 Suporte

### Onde consigo ajuda?
1. Leia o `README.md` completo
2. Veja os `EXEMPLOS.md` de personalização
3. Consulte o `INSTALACAO.md`
4. Abra o Console do navegador (F12)
5. Procure no Stack Overflow

### O código tem bugs?
O código foi testado, mas sempre pode haver melhorias. Se encontrar um bug:
1. Anote o erro exato
2. Veja o Console (F12)
3. Tente reproduzir o problema
4. Verifique se não é problema de configuração

### Posso contratar suporte?
Este é um projeto open source. Para suporte profissional, procure um desenvolvedor web freelancer.

---

## 🚀 Próximos Passos

### Quero adicionar mais recursos
Veja o arquivo `EXEMPLOS.md` com várias ideias de features.

### Quero integrar com banco de dados
Você precisará:
- Backend (Node.js, PHP, Python)
- Banco de dados (MySQL, MongoDB)
- API REST
- Conhecimento técnico avançado

### Quero transformar em app
Considere:
- Progressive Web App (PWA)
- React Native
- Flutter
- Ou continue com site (mais fácil de manter)

---

**Não encontrou sua pergunta? Consulte os outros arquivos de documentação! 📚**
