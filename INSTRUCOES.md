# 🚀 Instruções para Executar a Fintech App

## ✅ Pré-requisitos

Antes de iniciar, certifique-se de que:

1. **Backend Spring Boot está rodando** em `http://localhost:8080`
2. **Node.js** está instalado (versão 16 ou superior)
3. **npm** está funcionando

## 🔧 Instalação

1. **Navegue até a pasta do projeto**:
```bash
cd "c:\Users\theuz\Documents\fiap\fintech-app"
```

2. **Verifique se as dependências estão instaladas**:
```bash
npm install
```

## ▶️ Executar a aplicação

```bash
npm start
```

A aplicação será aberta em `http://localhost:3000`

## 🧪 Testando a Aplicação

### 1. Primeiro Acesso
- Acesse `http://localhost:3000`
- Você será redirecionado para a tela de login
- Clique em "Cadastre-se" para criar uma conta

### 2. Cadastro de Usuário
- **Nome**: Digite seu nome completo
- **Email**: Digite um email válido
- **Senha**: Mínimo 6 caracteres
- **Confirmar Senha**: Repita a senha

### 3. Login
- Use o email e senha cadastrados
- Após o login, você será direcionado para o Dashboard

### 4. Navegação
- **Dashboard**: Visão geral financeira
- **Receitas**: Gerenciar entradas de dinheiro
- **Despesas**: Controlar gastos
- **Investimentos**: Acompanhar investimentos

## 🔌 Testando a Integração com o Backend

### Endpoints que serão chamados:

#### Autenticação (Futuro)
- `POST /api/auth/register` - Cadastro ✅
- `POST /api/auth/login` - Login (quando implementado)

#### Receitas
- `GET /api/receitas` - Listar receitas
- `POST /api/receitas` - Criar receita
- `PUT /api/receitas/{id}` - Atualizar receita
- `DELETE /api/receitas/{id}` - Excluir receita

#### Despesas
- `GET /api/despesas` - Listar despesas
- `POST /api/despesas` - Criar despesa
- `PUT /api/despesas/{id}` - Atualizar despesa
- `DELETE /api/despesas/{id}` - Excluir despesa

#### Investimentos
- `GET /api/investimentos` - Listar investimentos
- `POST /api/investimentos` - Criar investimento
- `PUT /api/investimentos/{id}` - Atualizar investimento
- `DELETE /api/investimentos/{id}` - Excluir investimento

## 🐛 Troubleshooting

### Problema: "Cannot connect to backend"
**Solução**: 
1. Verifique se o Spring Boot está rodando em `http://localhost:8080`
2. Teste no navegador: `http://localhost:8080/api/usuarios`

### Problema: "CORS Error"
**Solução**: 
1. Certifique-se de que o backend tem `@CrossOrigin` configurado
2. Ou adicione a anotação nos controllers

### Problema: "401 Unauthorized"
**Solução**:
1. Por enquanto, as rotas estão sem autenticação JWT
2. Quando implementar JWT, o token será automaticamente adicionado

### Problema: Página em branco
**Solução**:
1. Abra o Console do navegador (F12)
2. Verifique se há erros JavaScript
3. Verifique a aba Network para erros de API

## 📊 Dados de Teste

Você pode usar estes dados para testar:

### Receitas
```json
{
  "descricao": "Salário Novembro",
  "valor": 5000.00,
  "data": "2025-11-01",
  "categoria": "Trabalho"
}
```

### Despesas
```json
{
  "descricao": "Supermercado",
  "valor": 250.50,
  "data": "2025-11-05", 
  "categoria": "Alimentação"
}
```

### Investimentos
```json
{
  "descricao": "Tesouro Selic 2026",
  "valor": 1000.00,
  "data": "2025-11-01",
  "categoria": "Renda Fixa"
}
```

## 🔍 Monitoramento

### Console do Navegador
- Abra F12 > Console
- Verifique logs de requisições e erros

### Network Tab
- F12 > Network
- Monitore as chamadas para `/api/*`
- Status 200: Sucesso
- Status 4xx/5xx: Erro

### Backend Logs
- Monitore o console do Spring Boot
- Verifique se as requisições estão chegando

## 🎯 Próximos Passos

1. **Implementar JWT no backend**
2. **Ajustar interceptor de autenticação**
3. **Adicionar validações de formulário**
4. **Implementar relatórios**
5. **Adicionar gráficos**

---

**Dúvidas?** Verifique os logs do console e da rede para diagnosticar problemas!