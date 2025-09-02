# Cartão de Visita Digital - Versão Web

Uma página web responsiva do cartão de visita digital, adaptada do projeto React Native original para funcionar em navegadores web.

## 🌐 Demonstração

A aplicação está rodando localmente em: http://localhost:5173/

## ✨ Funcionalidades

- **Design responsivo**: Adaptável a diferentes tamanhos de tela
- **Avatar personalizado**: Círculo com inicial do nome e gradiente
- **Layout profissional**: Organizado com Flexbox e Tailwind CSS
- **Contatos interativos**: Email, telefone e LinkedIn clicáveis
- **Efeitos visuais**: Hover effects e transições suaves
- **Ícones modernos**: Usando Lucide React icons

## 🛠️ Tecnologias Utilizadas

- **React 18**: Framework JavaScript para interfaces
- **Vite**: Build tool rápido e moderno
- **Tailwind CSS**: Framework CSS utilitário
- **Lucide React**: Biblioteca de ícones
- **CSS3**: Estilos customizados e animações

## 🚀 Como Executar

### Desenvolvimento
```bash
cd cartao-visita-web
pnpm install
pnpm run dev --host
```

### Produção
```bash
pnpm run build
pnpm run preview
```

## 📁 Estrutura do Projeto

```
cartao-visita-web/
├── src/
│   ├── components/
│   │   └── CartaoVisita.jsx    # Componente principal do cartão
│   ├── App.jsx                 # Componente raiz da aplicação
│   ├── App.css                 # Estilos customizados
│   └── main.jsx               # Ponto de entrada
├── dist/                      # Build de produção
├── index.html                 # Template HTML
└── package.json              # Dependências e scripts
```

## 🎨 Personalização

Para personalizar o cartão com suas informações, edite o objeto `perfil` no arquivo `src/components/CartaoVisita.jsx`:

```javascript
const perfil = {
  nome: 'Seu Nome',
  cargo: 'Seu Cargo',
  inicial: 'S',
  email: 'seu.email@email.com',
  telefone: '(11) 99999-9999',
  linkedin: 'linkedin.com/in/seuperfil',
  resumo: 'Sua descrição profissional...'
};
```

## 📱 Responsividade

O cartão é totalmente responsivo e se adapta a:
- **Desktop**: Layout completo com hover effects
- **Tablet**: Ajustes de tamanho e espaçamento
- **Mobile**: Layout otimizado para telas pequenas

## 🎯 Diferenças da Versão React Native

- **Navegação web**: Links abrem em nova aba
- **Ícones**: Lucide React em vez de elementos nativos
- **Estilos**: CSS + Tailwind em vez de StyleSheet
- **Interações**: Hover effects e transições web
- **Layout**: Flexbox CSS padrão

## 🚀 Deploy

O projeto está pronto para deploy em qualquer plataforma de hospedagem estática:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

Basta fazer upload da pasta `dist/` após executar `pnpm run build`.

