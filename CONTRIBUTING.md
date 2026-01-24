# Guia de Contribuição - Documentação

## 🎯 Como Adicionar Nova Página de Documentação

### 1. Criar o Arquivo da Página

Crie um arquivo em `src/app/docs/seu-topico/page.tsx`:

```tsx
"use client";

import Link from "next/link";
import { CodeBlock, Callout } from "@/components/docs";

export default function SeuTopicoPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      {/* Título principal */}
      <h1>Título da Página</h1>
      
      {/* Lead text - descrição */}
      <p className="lead">
        Descrição resumida do conteúdo desta página.
      </p>

      {/* Seções */}
      <h2>Primeira Seção</h2>
      <p>Conteúdo explicativo...</p>

      {/* Exemplo de código */}
      <CodeBlock language="typescript" title="exemplo.ts">
{`const exemplo = {
  prop: 'valor'
};`}
      </CodeBlock>

      {/* Avisos importantes */}
      <Callout type="info">
        Informação útil para o leitor
      </Callout>

      {/* Links para outras páginas */}
      <h2>Próximos Passos</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/outro-topico"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Título do Link →
          </h3>
          <p className="text-slate-400 text-sm">
            Descrição do que o leitor encontrará.
          </p>
        </Link>
      </div>
    </div>
  );
}
```

### 2. Adicionar na Sidebar

Edite `src/components/docs/DocsSidebar.tsx` e adicione o link:

```tsx
const navigation: NavItem[] = [
  // ... outras seções
  {
    title: "Sua Categoria",
    href: "/docs/sua-categoria",
    items: [
      { title: "Seu Tópico", href: "/docs/seu-topico" }, // ← Adicione aqui
    ],
  },
];
```

### 3. Testar

```bash
npm run dev
```

Acesse `http://localhost:3000/docs/seu-topico`

## 📝 Boas Práticas

### Estrutura do Conteúdo

1. **Sempre comece com H1** - Um único título principal
2. **Use lead text** - Parágrafo de introdução com classe `lead`
3. **Hierarquia clara** - H2 para seções principais, H3 para subseções
4. **Exemplos práticos** - Sempre que possível, inclua código
5. **Links de navegação** - Direcione para tópicos relacionados

### Exemplos de Código

```tsx
// ✅ Bom - Com linguagem e título
<CodeBlock language="typescript" title="src/exemplo.ts">
{`código aqui`}
</CodeBlock>

// ✅ Bom - Com linguagem
<CodeBlock language="bash">
{`npm install pacote`}
</CodeBlock>

// ⚠️ Evite - Sem especificar linguagem
<CodeBlock>
{`código genérico`}
</CodeBlock>
```

### Callouts

Use callouts para destacar informações importantes:

```tsx
// ✅ Info - Informações gerais
<Callout type="info">
  Este é o comportamento padrão...
</Callout>

// ⚠️ Warning - Avisos e cuidados
<Callout type="warning" title="Atenção">
  Cuidado ao fazer isso...
</Callout>

// ✅ Success - Confirmações e boas práticas
<Callout type="success">
  Parabéns! Você completou...
</Callout>

// ❌ Error - Erros comuns e troubleshooting
<Callout type="error">
  Se você ver este erro...
</Callout>
```

### Cards de Navegação

Para criar cards clicáveis ao final das páginas:

```tsx
<div className="not-prose grid md:grid-cols-2 gap-4 mt-8">
  <Link
    href="/docs/topico-1"
    className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
  >
    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
      Tópico 1 →
    </h3>
    <p className="text-slate-400 text-sm">
      Descrição breve
    </p>
  </Link>

  <Link
    href="/docs/topico-2"
    className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
  >
    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
      Tópico 2 →
    </h3>
    <p className="text-slate-400 text-sm">
      Descrição breve
    </p>
  </Link>
</div>
```

### Tabelas

```tsx
<div className="not-prose my-6">
  <table className="w-full text-sm">
    <thead className="bg-slate-800/50 text-slate-300">
      <tr>
        <th className="px-4 py-3 text-left">Coluna 1</th>
        <th className="px-4 py-3 text-left">Coluna 2</th>
      </tr>
    </thead>
    <tbody className="text-slate-400">
      <tr className="border-t border-slate-800/50">
        <td className="px-4 py-3">Valor 1</td>
        <td className="px-4 py-3">Valor 2</td>
      </tr>
    </tbody>
  </table>
</div>
```

## 🎨 Classes Úteis

### Typography
- `prose prose-invert prose-slate max-w-none` - Container principal
- `lead` - Texto de introdução maior
- `not-prose` - Remove estilos de prose (para cards, etc)

### Cores por Categoria
- `text-blue-400` / `hover:text-blue-400` - Getting Started
- `text-purple-400` / `hover:text-purple-400` - Architecture
- `text-green-400` / `hover:text-green-400` - Guides
- `text-orange-400` / `hover:text-orange-400` - API Reference

### Componentes Comuns
- `glass` - Efeito glassmorphism
- `rounded-xl` - Bordas arredondadas
- `p-6` - Padding padrão para cards

## 🔍 Checklist de Qualidade

Antes de considerar sua página completa:

- [ ] Título H1 claro e descritivo
- [ ] Lead text explicando o conteúdo
- [ ] Seções bem organizadas (H2, H3)
- [ ] Pelo menos um exemplo de código
- [ ] Callouts para informações importantes
- [ ] Links para tópicos relacionados
- [ ] Cards de navegação ao final
- [ ] Linguagem clara e objetiva
- [ ] Exemplos práticos e realistas
- [ ] Testado no navegador

## 📚 Tipos de Páginas

### 1. Tutorial (Passo a Passo)
Exemplo: `/docs/guides/first-screen`

Estrutura:
- O que vamos construir
- Pré-requisitos
- Passo 1, 2, 3... (com código)
- Resultado final
- Próximos passos

### 2. Conceito (Explicação)
Exemplo: `/docs/architecture`

Estrutura:
- O que é?
- Por que usar?
- Como funciona?
- Exemplos
- Benefícios
- Links relacionados

### 3. Referência (API Docs)
Exemplo: `/docs/api`

Estrutura:
- Overview
- Lista de items
- Exemplos de uso
- Props/Parâmetros
- Tipos
- Links para detalhes

### 4. Guia (How-to)
Exemplo: `/docs/prebuild`

Estrutura:
- Contexto
- Quando usar
- Como fazer
- Troubleshooting
- Melhores práticas

## 🎯 Exemplos Reais

Páginas existentes que seguem estas práticas:
- `/docs/getting-started` - Tutorial de instalação
- `/docs/architecture` - Conceito MVVM
- `/docs/api` - Referência da API
- `/docs/prebuild` - Guia sobre prebuild

Use-as como referência!

## 💡 Dicas Finais

1. **Seja conciso** - Explique de forma clara e direta
2. **Use exemplos reais** - Código que realmente funciona
3. **Pense no leitor** - O que ele precisa saber?
4. **Mantenha atualizado** - Revise quando houver mudanças
5. **Teste os exemplos** - Garanta que o código funciona
6. **Links internos** - Conecte tópicos relacionados
7. **Visual consistente** - Siga o padrão existente

## 🚀 Pronto para Contribuir!

Agora você tem tudo que precisa para adicionar conteúdo à documentação.
Se tiver dúvidas, consulte as páginas existentes ou abra uma issue no GitHub.

**Happy documenting! 📝✨**
