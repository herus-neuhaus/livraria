# 📚 Sistema de Gerenciamento de Livraria - Cabana Literária

Um sistema completo para gerenciamento de livraria com frontend React/TypeScript e backend Node.js/Express, integrado com banco de dados SQL Server.

## 🚀 Funcionalidades

### 📖 Gestão de Livros
- Cadastro completo de livros (título, autor, ISBN, ano, quantidade, disponibilidade)
- Edição e exclusão de livros
- Controle de estoque
- Busca por título, autor ou ISBN

### 👥 Gestão de Clientes
- Cadastro de clientes (nome, email, telefone, endereço)
- Edição e exclusão de clientes
- Busca por nome, email ou endereço

### 📋 Gestão de Empréstimos
- Sistema de empréstimos com controle de datas
- Devoluções com atualização automática do estoque
- Histórico de empréstimos ativos e devolvidos
- Controle de disponibilidade dos livros

### 📊 Dashboard e Relatórios
- Estatísticas em tempo real
- Relatórios de livros mais emprestados
- Análise de atividade dos clientes
- Visão geral do sistema

## 🏗️ Arquitetura

### Frontend (React + TypeScript)
- **Framework**: React 18 com TypeScript
- **UI Components**: Shadcn/ui com Tailwind CSS
- **Estado**: React Hooks
- **Roteamento**: React Router
- **Build Tool**: Vite

### Backend (Node.js + Express)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Banco de Dados**: SQL Server
- **ORM**: mssql (driver nativo)
- **CORS**: Habilitado para desenvolvimento

## 📋 Pré-requisitos

- **Node.js** 16+ 
- **SQL Server** 2019+ ou Azure SQL Database
- **npm** ou **yarn**
- **Git**

## 🛠️ Instalação e Configuração

### 1. Clone o Repositório
```bash
git clone <url-do-repositorio>
cd livraria
```

### 2. Configurar o Backend

```bash
cd backend
npm install
```

**Configurar Banco de Dados:**
1. Execute o script `database.sql` no SQL Server Management Studio
2. Copie o arquivo `env.example` para `.env`
3. Configure as variáveis de ambiente:

```env
DB_SERVER=localhost
DB_DATABASE=Livraria
DB_USER=sa
DB_PASSWORD=SuaSenha123
DB_PORT=1433
PORT=3001
```

**Executar o Backend:**
```bash
# Desenvolvimento (com auto-reload)
npm run dev

# Produção
npm start
```

### 3. Configurar o Frontend

```bash
cd ../
npm install
```

**Executar o Frontend:**
```bash
npm run dev
```

## 🌐 Acessos

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001
- **API Health Check**: http://localhost:3001/api/health

## 📚 Endpoints da API

### Livros
- `GET /api/books` - Listar todos os livros
- `POST /api/books` - Criar novo livro
- `PUT /api/books/:id` - Atualizar livro
- `DELETE /api/books/:id` - Excluir livro

### Clientes
- `GET /api/clients` - Listar todos os clientes
- `POST /api/clients` - Criar novo cliente
- `PUT /api/clients/:id` - Atualizar cliente
- `DELETE /api/clients/:id` - Excluir cliente

### Empréstimos
- `GET /api/loans` - Listar todos os empréstimos
- `POST /api/loans` - Criar novo empréstimo
- `POST /api/loans/:id/return` - Devolver empréstimo

### Dashboard
- `GET /api/dashboard` - Estatísticas gerais
- `GET /api/reports/top-books` - Livros mais emprestados
- `GET /api/reports/clients-activity` - Atividade dos clientes

## 🗄️ Estrutura do Banco de Dados

### Tabela: Livros
- `id` (INT, PK) - Identificador único
- `titulo` (NVARCHAR) - Título do livro
- `autor` (NVARCHAR) - Autor do livro
- `isbn` (NVARCHAR) - ISBN único
- `anoPublicacao` (INT) - Ano de publicação
- `quantidade` (INT) - Quantidade em estoque
- `disponivel` (BIT) - Status de disponibilidade

### Tabela: Clientes
- `id` (INT, PK) - Identificador único
- `nome` (NVARCHAR) - Nome completo
- `email` (NVARCHAR) - Email único
- `telefone` (NVARCHAR) - Telefone
- `endereco` (NVARCHAR) - Endereço completo

### Tabela: Emprestimos
- `id` (INT, PK) - Identificador único
- `livro_id` (INT, FK) - Referência ao livro
- `cliente_id` (INT, FK) - Referência ao cliente
- `dataEmprestimo` (DATE) - Data do empréstimo
- `dataDevolucaoPrevista` (DATE) - Data prevista para devolução
- `dataDevolucaoReal` (DATE) - Data real da devolução
- `devolvido` (BIT) - Status da devolução

## 🧪 Testando o Sistema

### 1. Verificar Backend
```bash
curl http://localhost:3001/api/health
```

### 2. Criar um Livro
```bash
curl -X POST http://localhost:3001/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Dom Casmurro",
    "autor": "Machado de Assis",
    "isbn": "9788535902778",
    "anoPublicacao": 1899,
    "quantidade": 5,
    "disponivel": true
  }'
```

### 3. Acessar Frontend
Abra http://localhost:5173 no navegador e teste as funcionalidades:
- Cadastrar livros
- Cadastrar clientes
- Realizar empréstimos
- Visualizar dashboard

## 🔧 Configurações Avançadas

### Variáveis de Ambiente
- `DB_SERVER`: Servidor SQL Server
- `DB_DATABASE`: Nome do banco de dados
- `DB_USER`: Usuário do banco
- `DB_PASSWORD`: Senha do banco
- `DB_PORT`: Porta do SQL Server (padrão: 1433)
- `PORT`: Porta do servidor Node.js (padrão: 3001)

### CORS
O backend está configurado para aceitar requisições de qualquer origem em desenvolvimento. Para produção, configure adequadamente.

## 🚨 Solução de Problemas

### Erro de Conexão com Banco
- Verifique se o SQL Server está rodando
- Confirme as credenciais no arquivo `.env`
- Teste a conexão manualmente

### Erro de Porta
- Verifique se as portas 3001 e 5173 não estão sendo usadas
- Altere as portas nos arquivos de configuração se necessário

### Erro de CORS
- Verifique se o backend está rodando na porta correta
- Confirme se o CORS está configurado corretamente

## 📁 Estrutura do Projeto

```
livraria/
├── backend/                 # Servidor Node.js
│   ├── config/             # Configurações do banco
│   ├── routes/             # Rotas da API
│   ├── database.sql        # Script do banco
│   ├── env.example         # Exemplo de variáveis
│   ├── package.json        # Dependências do backend
│   └── server.js           # Servidor principal
├── src/                    # Frontend React
│   ├── components/         # Componentes React
│   ├── services/           # Serviços de API
│   ├── types/              # Tipos TypeScript
│   ├── hooks/              # Hooks customizados
│   └── App.tsx             # Aplicação principal
├── package.json            # Dependências do frontend
└── README.md               # Este arquivo
```

## 🚀 Deploy

### Backend (Produção)
```bash
cd backend
npm install --production
npm start
```

### Frontend (Produção)
```bash
npm run build
# Servir a pasta dist com um servidor web
```

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

## 👥 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Verifique a documentação da API
- Consulte os logs do servidor

## 🔄 Atualizações Recentes

- ✅ Integração completa frontend-backend
- ✅ Sistema de empréstimos funcional
- ✅ Dashboard com estatísticas em tempo real
- ✅ Relatórios e análises
- ✅ Interface responsiva e moderna
- ✅ Validações e tratamento de erros
- ✅ Documentação completa

---

**Desenvolvido com ❤️ para a Cabana Literária**
