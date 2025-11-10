# Controle de Gastos e Tarefas - Next.js

Um aplicativo web moderno de gerenciamento de finanças e tarefas, construído com **Next.js 16**, **TypeScript**, **Tailwind CSS** e **Supabase**.

🔗 **Live Demo**: http://localhost:3000  
📚 **Auth Guide**: Veja `AUTH_SETUP.md` para detalhes de autenticação  
📖 **Estrutura**: Veja `GUIDE.md` para entender o código

---

## ✨ Funcionalidades

### 💰 **Finanças**
- Registrar despesas e receitas
- Categorizar transações
- Visualizar saldo total
- Gráficos de gastos por categoria
- Histórico de 7 dias

### ✅ **Tarefas**
- Criar tarefas com prioridade (baixa, média, alta)
- Marcar tarefas como concluídas
- Agendar tarefas com data e hora
- Duração estimada de tarefas

### 🔐 **Autenticação**
- Cadastro e login com email/senha
- Gerenciamento de sessão via Supabase
- Menu de usuário no header
- Logout seguro

### 🎨 **Interface**
- Dark mode otimizado para melhor legibilidade
- Design responsivo (mobile, tablet, desktop)
- Componentes UI reutilizáveis (Radix UI + Tailwind)
- Notificações em tempo real (Sonner)

---

## 🚀 Começando

### Pré-requisitos
- **Node.js** 18+ instalado
- **npm** ou **yarn**
- Conta **Supabase** (gratuita em https://supabase.com)

### Instalação

1. **Clone o repositório**:
   ```bash
   cd controle-de-gastos-e-tarefas-nextjs
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**:
   - Crie arquivo `.env.local` na raiz do projeto
   - Adicione suas credenciais Supabase:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
   NEXT_PUBLIC_API_BASE=sua-url-funcao-serverless
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

5. **Acesse a aplicação**:
   - Abra http://localhost:3000 no navegador

---

## 📁 Estrutura do Projeto

```
controle-de-gastos-e-tarefas-nextjs/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Dashboard (/)
│   ├── login/page.tsx           # Login
│   ├── register/page.tsx        # Registro
│   ├── financas/page.tsx        # Finanças
│   ├── tarefas/page.tsx         # Tarefas
│   └── layout.tsx               # Layout raiz
│
├── components/                   # Componentes reutilizáveis
│   ├── ui/                      # Componentes Radix UI + Tailwind
│   ├── AuthForm.tsx             # Formulário de auth
│   └── UserMenu.tsx             # Menu de usuário
│
├── contexts/                    # React Contexts
│   ├── AuthContext.tsx          # Estado de autenticação
│   └── DataContext.tsx          # Estado de dados (transações/tarefas)
│
├── utils/supabase/              # Utilitários Supabase
│   ├── client.ts                # Cliente Supabase
│   └── auth.ts                  # Funções de autenticação
│
├── styles/
│   └── globals.css              # Estilos globais + dark mode
│
├── .env.local                   # Variáveis de ambiente (não commitado)
├── package.json                 # Dependências
├── tsconfig.json                # Configuração TypeScript
├── tailwind.config.cjs          # Configuração Tailwind
├── next.config.js               # Configuração Next.js
├── AUTH_SETUP.md                # Guia de autenticação
├── GUIDE.md                     # Guia de código (beginner-friendly)
└── README.md                    # Este arquivo
```

---

## 🛠 Scripts Disponíveis

```bash
# Inicia servidor de desenvolvimento
npm run dev

# Compila para produção
npm run build

# Inicia servidor de produção
npm start
```

---

## 🔐 Autenticação & Supabase

### Configuração Rápida

1. Vá para https://app.supabase.com e crie um novo projeto
2. Copie a URL e chave anônima do projeto
3. Cole em `.env.local`
4. Pronto! A autenticação está configurada

### Rotas Protegidas

As páginas `/financas` e `/tarefas` usam dados globais. Para protegê-las:

```tsx
import { useAuth } from "@/contexts/AuthContext";

export default function FinancasPage() {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <div>Carregando...</div>;
  if (!isAuthenticated) return <redirect href="/login" />;
  
  return <div>Seu conteúdo protegido</div>;
}
```

---

## 🎨 Personalizações

### Cores Dark Mode

Edite `styles/globals.css` na seção `.dark`:

```css
.dark {
  --background: #0a0a0a;      /* Fundo principal */
  --foreground: #f5f5f5;      /* Texto */
  --primary: #60a5fa;         /* Cor primária (azul) */
  --accent: #8b5cf6;          /* Cor de destaque (roxo) */
  /* ... outras cores */
}
```

### Componentes UI

Todos os componentes estão em `components/ui/`:
- `button.tsx` - Botões com variantes
- `card.tsx` - Cards/painéis
- `input.tsx` - Campos de entrada
- `tabs.tsx` - Abas
- etc.

---

## 📊 Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|-----------|--------|----------|
| **Next.js** | 16.0.1 | Framework React com App Router |
| **TypeScript** | 5.6 | Tipagem estática |
| **React** | 18.3 | Biblioteca de UI |
| **Tailwind CSS** | 3.4 | Utilitários CSS |
| **Supabase** | 2.49 | Backend BaaS com PostgreSQL |
| **Radix UI** | Latest | Componentes acessíveis |
| **Lucide Icons** | 0.487 | Ícones vetoriais |
| **Recharts** | 2.15 | Gráficos React |
| **Sonner** | 2.0 | Notificações toast |

---

## 🐛 Troubleshooting

### "Cannot find module" errors
```bash
# Limpe node_modules e reinstale
rm -r node_modules package-lock.json
npm install
```

### Dev server não inicia
```bash
# Limpe cache Next.js
rm -r .next
npm run dev
```

### Auth não funciona
1. Verifique `.env.local` existe e tem as chaves corretas
2. Abra console do navegador (F12) e procure por erros
3. Confirme que Supabase está online e acessível

### Dark mode não aplicado
- Confirme que `html` tem `className="dark"` em `layout.tsx`
- Limpe cache do navegador (Ctrl+Shift+Delete)
- Verifique que Tailwind está compilando CSS

---

## 📚 Documentação Completa

- **Auth Setup**: Leia `AUTH_SETUP.md` para guia detalhado de autenticação
- **Code Guide**: Leia `GUIDE.md` para entender cada parte do código
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Tailwind Docs**: https://tailwindcss.com/docs

---

## 🚢 Deploy

### Vercel (Recomendado)
```bash
# Deploy automático ao fazer push para main
# Acesse https://vercel.com e conecte seu repositório
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Variáveis de Ambiente em Produção
Adicione em seu host (Vercel, Docker, etc.):
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_API_BASE=...
```

---

## 📝 Licença

Projeto educacional. Livre para usar e modificar.

---

## 💡 Próximas Features

- [ ] Autenticação com Google/GitHub
- [ ] Recuperação de senha
- [ ] Compartilhamento de tarefas/finanças
- [ ] Exportar dados (CSV/PDF)
- [ ] Modo offline com Service Workers
- [ ] Temas personalizáveis
- [ ] Múltiplas contas simultâneas

---

**Desenvolvido com ❤️ usando Next.js 16, TypeScript e Supabase**
