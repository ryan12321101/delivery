# 🚀 Guia Rápido de Configuração

## ⚡ Início Rápido

### 1️⃣ Configure o WhatsApp (OBRIGATÓRIO)

Abra o arquivo `js/payment.js` e altere a linha 2:

```javascript
const WHATSAPP_NUMBER = '5511999999999';
```

**Formato correto:**
- `55` = Código do Brasil
- `11` = DDD da sua cidade
- `999999999` = Número do WhatsApp (9 dígitos para celular)

**Exemplo real:**
```javascript
const WHATSAPP_NUMBER = '5511987654321';
```

### 2️⃣ Teste o Site

1. Abra o arquivo `index.html` no navegador
2. Adicione produtos ao carrinho
3. Preencha os dados no checkout
4. Escolha forma de pagamento
5. Verifique se o WhatsApp abre corretamente

### 3️⃣ Personalize (Opcional)

#### Mudar o Nome da Lanchonete

Edite `index.html` nas linhas 14 e 17:

```html
<h1>SEU NOME AQUI</h1>
```

#### Alterar Produtos

Edite `js/products.js` - adicione, remova ou modifique produtos:

```javascript
{
    id: 13,
    name: "Novo Produto",
    description: "Descrição deliciosa",
    price: 29.90,
    image: "URL_DA_IMAGEM"
}
```

#### Mudar Cores

Edite `css/style.css` nas linhas 13-15:

```css
--primary-color: #E71D36;  /* Sua cor principal */
--primary-dark: #C21028;   /* Versão mais escura */
```

## 📱 Para Publicar o Site

Use a **aba Publish** desta plataforma para colocar seu site no ar!

## ✅ Checklist de Lançamento

- [ ] WhatsApp configurado corretamente
- [ ] Produtos atualizados com suas ofertas
- [ ] Nome da lanchonete personalizado
- [ ] Testado em celular e computador
- [ ] Todas as funcionalidades testadas
- [ ] Site publicado

## 🆘 Problemas Comuns

### WhatsApp não abre
✅ Verifique se o número está no formato correto (55 + DDD + número)

### Produtos não aparecem
✅ Verifique se o arquivo `js/products.js` está correto

### Layout quebrado no celular
✅ Limpe o cache do navegador (Ctrl + Shift + R)

### QR Code não aparece
✅ Verifique sua conexão com internet (biblioteca CDN)

## 💡 Dicas Pro

1. **Use imagens de qualidade** nos produtos (recomendado: 400x300px)
2. **Teste em diferentes celulares** antes de lançar
3. **Mantenha descrições curtas** e atrativas
4. **Atualize preços regularmente**
5. **Responda rápido** no WhatsApp

## 📞 Suporte

Se precisar de ajuda, verifique:
- README.md completo
- Código comentado nos arquivos JS
- Console do navegador (F12) para erros

---

**Boa sorte com suas vendas! 🍔🚀**
