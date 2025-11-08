# 💰 Mais Din Din - Sistema Fintech

Uma aplicação completa de gestão financeira pessoal desenvolvida com **Spring Boot** (backend) e **ReactJS** (frontend), integrada ao banco de dados **Oracle**.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Execução](#instalação-e-execução)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [API Endpoints](#api-endpoints)
- [Contribuição](#contribuição)

## 🎯 Sobre o Projeto

O **Mais Din Din** é uma plataforma fintech completa que permite aos usuários gerenciar suas finanças pessoais através de:

- 💸 **Controle de Despesas**
- 💰 **Gestão de Receitas** 
- 📈 **Acompanhamento de Investimentos**
- 📊 **Dashboard com resumo financeiro**
- 👤 **Sistema de autenticação seguro**

## 🛠 Tecnologias

### Backend
- **Java 17+**
- **Spring Boot 3.x**
- **Spring Data JPA**
- **Spring Security + JWT**
- **Oracle Database**
- **Maven**

### Frontend  
- **React 18**
- **React Router DOM**
- **Axios**
- **CSS Modules**
- **Context API**

### Banco de Dados
- **Oracle Database** (Instância FIAP)

## ⚙️ Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

- **Java JDK 17+** - [Download](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **Git** - [Download](https://git-scm.com/)
- **IDE** (IntelliJ IDEA BACK-END, VS Code FRONT-END)
- **BACKEND** (No back o maven ja vem na pasta, só é necessario fazer o reload do maven para funcionar e depois só rodar o arquivo MaisDinDinApplication)

## 🚀 Instalação e Execução

### 1️⃣ Clone o Repositório

```bash
git clone <url-do-repositorio>
cd fiap
```

### 2️⃣ Configuração do Backend

1. **Navegue para o diretório do backend:**
   ```bash
   cd MaisDinDin
   ```

2. **Configure o banco de dados Oracle:**
   
   Edite o arquivo `src/main/resources/application.properties`:
   ```properties
   # Configurações do Oracle Database FIAP
   spring.datasource.url=jdbc:oracle:thin:@oracle.fiap.com.br:1521:ORCL
   spring.datasource.username=SEU_RM
   spring.datasource.password=SUA_SENHA
   spring.datasource.driver-class-name=oracle.jdbc.OracleDriver
   
   # JPA/Hibernate
   spring.jpa.hibernate.ddl-auto=update
   spring.jpa.show-sql=true
   spring.jpa.properties.hibernate.format_sql=true
   
   # Desabilitar Spring Security (para desenvolvimento)
   spring.autoconfigure.exclude=org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration
   ```

3. **Execute o backend:**
   ```bash
   mvn spring-boot:run
   ```
   
   Ou via IDE: Execute a classe `MaisDinDinApplication.java`

4. **Verifique se está rodando:**
   - Backend disponível em: `http://localhost:8080`
   - API Documentation: `http://localhost:8080/api`

### 3️⃣ Configuração do Frontend

1. **Navegue para o diretório do frontend:**
   ```bash
   cd fintech-app
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure a URL da API:**
   
   Verifique o arquivo `src/services/api.js`:
   ```javascript
   const API_URL = 'http://localhost:8080/api';
   ```

4. **Execute o frontend:**
   ```bash
   npm start
   ```

5. **Acesse a aplicação:**
   - Frontend disponível em: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
fiap/
├── MaisDinDin/                     # Backend Spring Boot
│   ├── src/main/java/br/com/fiap/MaisDinDin/
│   │   ├── controller/             # Controllers REST
│   │   ├── model/                  # Entidades JPA
│   │   ├── repository/             # Repositories
│   │   ├── service/                # Camada de serviço
│   │   └── config/                 # Configurações
│   ├── src/main/resources/
│   │   └── application.properties  # Configurações do Spring
│   └── pom.xml                     # Dependências Maven
│
└── fintech-app/                    # Frontend React
    ├── public/                     # Arquivos públicos
    ├── src/
    │   ├── components/             # Componentes React
    │   ├── pages/                  # Páginas da aplicação
    │   ├── services/               # Serviços de API
    │   ├── contexts/               # Context API
    │   └── styles/                 # Estilos CSS
    ├── package.json                # Dependências npm
    └── README.md                   # Este arquivo
```

## ✨ Funcionalidades

### 🔐 Autenticação
- [x] Cadastro de usuário
- [x] Login seguro com JWT
- [x] Validação de formulários
- [x] Controle de sessão

### 💸 Gestão de Despesas
- [x] Listar despesas
- [x] Adicionar nova despesa
- [x] Editar despesa existente
- [x] Excluir despesa
- [x] Filtros por categoria

### 💰 Controle de Receitas
- [x] Listar receitas
- [x] Adicionar nova receita
- [x] Editar receita existente
- [x] Excluir receita
- [x] Categorização de receitas

### 📈 Acompanhamento de Investimentos
- [x] Listar investimentos
- [x] Adicionar novo investimento
- [x] Editar investimento existente
- [x] Excluir investimento
- [x] Tipos de investimento

### 📊 Dashboard
- [x] Saldo atual calculado
- [x] Total de receitas do mês
- [x] Total de despesas do mês
- [x] Total em investimentos
- [x] Resumo financeiro
- [x] Próximas funcionalidades

### 👤 Perfil do Usuário
- [x] Dados isolados por usuário
- [x] Cada usuário vê apenas seus dados
- [x] Segurança de acesso

## 📡 API Endpoints

### Autenticação
```
POST   /api/auth/login     # Login do usuário
POST   /api/auth/register  # Cadastro de usuário
```

### Usuários
```
GET    /api/usuarios            # Listar usuários
GET    /api/usuarios/{id}       # Buscar usuário por ID
POST   /api/usuarios            # Criar usuário
PUT    /api/usuarios/{id}       # Atualizar usuário
DELETE /api/usuarios/{id}       # Deletar usuário
```

### Despesas
```
GET    /api/despesas                    # Listar todas as despesas
GET    /api/despesas/{id}               # Buscar despesa por ID
GET    /api/despesas/usuario/{usuarioId} # Despesas de um usuário
POST   /api/despesas                    # Criar despesa
PUT    /api/despesas/{id}               # Atualizar despesa
DELETE /api/despesas/{id}               # Deletar despesa
```

### Receitas
```
GET    /api/receitas                    # Listar todas as receitas
GET    /api/receitas/{id}               # Buscar receita por ID
GET    /api/receitas/usuario/{usuarioId} # Receitas de um usuário
POST   /api/receitas                    # Criar receita
PUT    /api/receitas/{id}               # Atualizar receita
DELETE /api/receitas/{id}               # Deletar receita
```

### Investimentos
```
GET    /api/investimentos                    # Listar todos os investimentos
GET    /api/investimentos/{id}               # Buscar investimento por ID
GET    /api/investimentos/usuario/{usuarioId} # Investimentos de um usuário
POST   /api/investimentos                    # Criar investimento
PUT    /api/investimentos/{id}               # Atualizar investimento
DELETE /api/investimentos/{id}               # Deletar investimento
```

## 🎨 Como Usar

1. **Cadastre-se** na aplicação
2. **Faça login** com suas credenciais
3. **Adicione receitas** para controlar sua renda
4. **Registre despesas** para acompanhar gastos
5. **Cadastre investimentos** para monitorar aplicações
6. **Visualize o dashboard** para resumo financeiro

## 🛠 Resolução de Problemas

### Backend não inicia
- Verifique se o Java 17+ está instalado
- Confirme as credenciais do Oracle no `application.properties`
- Teste conexão com o banco Oracle

### Frontend não conecta com a API
- Verifique se o backend está rodando na porta 8080
- Confirme a URL da API no arquivo `src/services/api.js`
- Verifique o console do navegador para erros

### Erro de CORS
- Confirme que `@CrossOrigin(origins = "*")` está nos controllers
- Verifique configuração de CORS no Spring Boot

## 👥 Contribuição

Este projeto foi desenvolvido como parte do curso da **FIAP** para demonstrar integração completa entre:

- **Java Spring Boot** (Backend)
- **ReactJS** (Frontend) 
- **Oracle Database** (Banco de dados)

## 📄 Licença

Este projeto é desenvolvido para fins acadêmicos como parte do curso da FIAP.

---

**Desenvolvido com ❤️ para FIAP - 2024**

### 🚀 Próximos Passos
- [ ] Relatórios em PDF
- [ ] Gráficos interativos
- [ ] Exportação de dados
- [ ] Notificações push
- [ ] Planejamento de metas

---

**🎯 Projeto completo e funcional!** Todas as funcionalidades implementadas e testadas.
