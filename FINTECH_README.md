# 💰 Mais Dindin - Fintech App

Uma aplicação de controle financeiro pessoal desenvolvida em React com integração a uma API Spring Boot.

## 🚀 Funcionalidades

- **Dashboard Financeiro**: Visão geral do saldo, receitas, despesas e investimentos
- **Gestão de Receitas**: Cadastro e controle de todas as fontes de renda
- **Controle de Despesas**: Organização de gastos por categoria
- **Acompanhamento de Investimentos**: Monitoramento de rendimentos e performance
- **Autenticação JWT**: Sistema de login e registro seguro
- **Interface Responsiva**: Design moderno e adaptável

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19.2.0** - Framework JavaScript
- **React Router DOM** - Roteamento da aplicação
- **Styled Components** - Estilização CSS-in-JS
- **Axios** - Cliente HTTP para API
- **React Icons** - Biblioteca de ícones

### Integração
- **API REST Spring Boot** - Backend em Java
- **Autenticação JWT** - Tokens de segurança
- **CORS configurado** - Comunicação frontend/backend

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Backend Spring Boot rodando em `http://localhost:8080`

### Passos para executar

1. **Clone o repositório e navegue até a pasta**
```bash
cd fintech-app
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure a API**
   - Certifique-se de que o backend Spring Boot está rodando em `http://localhost:8080`
   - A configuração da API está em `src/services/api.js`

4. **Inicie a aplicação**
```bash
npm start
```

5. **Acesse a aplicação**
   - Frontend: `http://localhost:3000`
   - Faça o cadastro ou login para acessar o sistema

## 🔧 Configuração da API

O arquivo `src/services/api.js` contém a configuração do Axios:

```javascript
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    timeout: 10000,
});
```

### Interceptors Configurados
- **Request**: Adiciona automaticamente o token JWT nos cabeçalhos
- **Response**: Trata erros 401 (não autorizado) redirecionando para login

## 📱 Estrutura da Aplicação

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Layout.js       # Layout principal com sidebar
│   └── ProtectedRoute.js # Proteção de rotas
├── contexts/           # Contextos React
│   └── AuthContext.js  # Gerenciamento de autenticação
├── pages/              # Páginas da aplicação
│   ├── Login.js        # Página de login
│   ├── Register.js     # Página de cadastro
│   ├── Dashboard.js    # Dashboard principal
│   ├── Receitas.js     # Gestão de receitas
│   ├── Despesas.js     # Gestão de despesas
│   └── Investimentos.js # Gestão de investimentos
├── services/           # Serviços de API
│   ├── api.js          # Configuração do Axios
│   ├── receitaService.js
│   ├── despesaService.js
│   ├── investimentoService.js
│   └── dashboardService.js
└── App.js              # Componente principal com rotas
```

## 🎯 Funcionalidades por Módulo

### 🏠 Dashboard
- Resumo financeiro (saldo atual, receitas e despesas do mês)
- Cards informativos com totais
- Indicadores visuais de performance

### 💰 Receitas
- Cadastro de receitas por categoria (Salário, Freelance, etc.)
- Listagem com filtros
- Edição e exclusão de registros
- Formatação automática de moeda

### 💳 Despesas
- Organização por categorias (Alimentação, Transporte, etc.)
- Filtros por categoria
- Controle detalhado de gastos
- Interface intuitiva para gestão

### 📈 Investimentos
- Cadastro de diferentes tipos de investimento
- Cálculo automático de rendimento
- Acompanhamento de performance
- Filtros por tipo de investimento

## 🔐 Autenticação

### Sistema JWT Implementado
- Login com email e senha
- Cadastro de novos usuários
- Token armazenado no localStorage
- Renovação automática de sessão
- Logout seguro

### Fluxo de Autenticação
1. Usuário faz login/cadastro
2. Backend retorna token JWT
3. Token é armazenado localmente
4. Todas as requisições incluem o token
5. Redirecionamento automático se token inválido

## 🎨 Design e UX

- **Design System Consistente**: Cores e espaçamentos padronizados
- **Responsividade**: Adaptável a diferentes tamanhos de tela
- **Feedback Visual**: Loading states e mensagens de erro
- **Iconografia**: React Icons para melhor UX
- **Acessibilidade**: Estrutura semântica e navegação por teclado

## 🔄 Estados da Aplicação

Cada página gerencia seus próprios estados:
- **Loading**: Durante carregamento de dados
- **Error**: Tratamento de erros com mensagens claras
- **Empty State**: Orientação quando não há dados
- **Form State**: Validação e submissão de formulários

## 📋 Próximas Implementações

- [ ] Gráficos interativos (Chart.js)
- [ ] Relatórios em PDF
- [ ] Metas financeiras
- [ ] Notificações push
- [ ] Modo escuro
- [ ] PWA (Progressive Web App)
- [ ] Importação de extratos bancários

## 🤝 Integração com Backend

### Endpoints Utilizados
- `POST /api/auth/login` - Autenticação
- `POST /api/auth/register` - Cadastro
- `GET /api/receitas` - Listar receitas
- `POST /api/receitas` - Criar receita
- `PUT /api/receitas/{id}` - Atualizar receita
- `DELETE /api/receitas/{id}` - Deletar receita
- (Similar para despesas e investimentos)

### Tratamento de Erros
- Timeouts configurados (10s)
- Retry automático para falhas de rede
- Mensagens de erro amigáveis ao usuário
- Logging detalhado no console para debug

## 🚀 Deploy

### Desenvolvimento
```bash
npm start  # Roda em http://localhost:3000
```

### Produção
```bash
npm run build  # Gera build otimizado
```

## 📞 Suporte

Para dúvidas sobre integração com o backend Spring Boot ou problemas na aplicação, verifique:

1. **Console do navegador** para erros JavaScript
2. **Network tab** para problemas de API
3. **Status do backend** em `http://localhost:8080`
4. **Logs do servidor** Spring Boot

---

Desenvolvido com ❤️ para o projeto FIAP - Mais Dindin