# PHL RN Boilerplate - Landing Page

Landing page e documentação para o [PHL RN Boilerplate](https://github.com/pedrohbl03/phl-rn-boilerplate) - um boilerplate moderno de React Native com Expo SDK 54, arquitetura MVVM e melhores práticas.

## 🚀 Funcionalidades

### Landing Page
- ✨ Design moderno com efeitos glassmorphism
- 🎨 Gradientes e animações suaves
- 📱 Totalmente responsivo
- 🌙 Tema escuro otimizado
- ⚡ Performance otimizada com Next.js 15

### Documentação Completa (/docs)
- 📚 Documentação interativa e navegável
- 🔍 Sidebar com navegação estruturada
- 📝 Componentes de código com syntax highlighting
- 💡 Callouts informativos (info, warning, success, error)
- 🎯 Guias práticos passo a passo
- 📖 Referência completa da API

## 📂 Estrutura da Documentação

```
src/app/docs/
├── page.tsx                      # Página inicial da documentação
├── layout.tsx                    # Layout com sidebar e navegação
├── getting-started/
│   └── page.tsx                  # Guia de instalação
├── architecture/
│   └── page.tsx                  # Explicação do padrão MVVM
├── project-structure/
│   └── page.tsx                  # Estrutura de pastas
├── prebuild/
│   └── page.tsx                  # Guia sobre prebuild
├── guides/
│   ├── page.tsx                  # Lista de guias
│   └── first-screen/
│       └── page.tsx              # Tutorial: Primeira tela
└── api/
    └── page.tsx                  # Referência da API

src/components/docs/
├── DocsNav.tsx                   # Navegação superior
├── DocsSidebar.tsx               # Sidebar com links
├── CodeBlock.tsx                 # Blocos de código
├── Callout.tsx                   # Avisos e dicas
└── index.ts                      # Exports
```

## 🎨 Componentes da Documentação

### CodeBlock
Renderiza blocos de código com syntax highlighting e botão de copiar:

```tsx
<CodeBlock language="typescript" title="exemplo.ts">
{`const hello = 'world';`}
</CodeBlock>
```

### Callout
Caixas de aviso com diferentes estilos:

```tsx
<Callout type="info">
  Informação importante
</Callout>

<Callout type="warning" title="Atenção">
  Cuidado com isso
</Callout>
```

Tipos disponíveis: `info`, `warning`, `success`, `error`

## 🛠️ Tecnologias Utilizadas

- **Next.js 15.3.4** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **@tailwindcss/typography** - Estilos para prosa

## 🚀 Começando

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/pedrohbl03/phl-rn-boilerplate-lp.git

# Entre na pasta
cd phl-rn-boilerplate-lp

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Build para Produção

```bash
# Gerar build otimizado
npm run build

# Iniciar em produção
npm start
```

## 📝 Páginas Criadas

### Landing Page (/)
- Hero section com imagem de fundo
- Features showcase
- Arquitetura MVVM
- Tech stack
- Get started section
- Sponsor section
- Footer

### Documentação (/docs)

#### Páginas Principais
1. **Introduction** (`/docs`) - Visão geral e quick start
2. **Getting Started** (`/docs/getting-started`) - Instalação completa
3. **Architecture** (`/docs/architecture`) - Padrão MVVM explicado
4. **Project Structure** (`/docs/project-structure`) - Organização de pastas
5. **Prebuild** (`/docs/prebuild`) - Entendendo o prebuild
6. **Guides** (`/docs/guides`) - Lista de guias
7. **First Screen** (`/docs/guides/first-screen`) - Tutorial completo
8. **API Reference** (`/docs/api`) - Referência da API

#### Seções da Sidebar
- **Getting Started**: Introduction, Installation, Structure, Prebuild
- **Architecture**: MVVM, Model, View, ViewModel
- **Core Concepts**: Navigation, State, Styling, i18n, Storage, Forms
- **Guides**: Create Screen, API, Language, Components, Theming
- **API Reference**: Hooks, Components, Stores, Utilities
- **Deployment**: Build, EAS, iOS, Android

## 🎯 Próximos Passos

Para expandir a documentação, crie mais páginas seguindo este padrão:

```tsx
// src/app/docs/seu-topico/page.tsx
"use client";

import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function SeuTopicoPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Seu Tópico</h1>
      <p className="lead">Descrição do tópico</p>
      
      <CodeBlock language="typescript">
        {`// Seu código aqui`}
      </CodeBlock>
      
      <Callout type="info">
        Dica importante
      </Callout>
    </div>
  );
}
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ por [PhL](https://github.com/pedrohbl03)

---

⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!
