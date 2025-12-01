# Backend da Livraria - Cabana Literária

Este é o backend do sistema de gerenciamento de livraria, desenvolvido em Node.js com Express e SQL Server.

## 🚀 Funcionalidades

- **Gestão de Livros**: CRUD completo para livros (título, autor, ISBN, ano, quantidade, disponibilidade)
- **Gestão de Clientes**: CRUD completo para clientes (nome, email, telefone, endereço)
- **Gestão de Empréstimos**: Sistema de empréstimos e devoluções com controle de datas
- **Dashboard**: Estatísticas e relatórios da livraria
- **API RESTful**: Endpoints bem estruturados para integração com frontend

## 📋 Pré-requisitos

- Node.js 16+ 
- SQL Server 2019+ ou Azure SQL Database
- npm ou yarn

## 🛠️ Instalação

1. **Clone o repositório e navegue para a pasta backend:**
   ```bash
   cd backend
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure o banco de dados:**
   - Execute o script `database.sql` no SQL Server Management Studio
   - Ou use o Azure Data Studio para executar o script

4. **Configure as variáveis de ambiente:**
   - Copie o arquivo `env.example` para `.env`
   - Ajuste as configurações do banco de dados:
   ```env
   DB_SERVER=localhost
   DB_DATABASE=Livraria
   DB_USER=sa
   DB_PASSWORD=SuaSenha123
   DB_PORT=1433
   PORT=3001
   ```

## 🚀 Executando o Servidor

### Desenvolvimento (com auto-reload):
```bash
npm run dev
```

### Produção:
```bash
npm start
```

O servidor estará rodando em `http://localhost:3001`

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

### Dashboard e Relatórios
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

## 🔧 Configurações

### Variáveis de Ambiente
- `DB_SERVER`: Servidor SQL Server
- `DB_DATABASE`: Nome do banco de dados
- `DB_USER`: Usuário do banco
- `DB_PASSWORD`: Senha do banco
- `DB_PORT`: Porta do SQL Server (padrão: 1433)
- `PORT`: Porta do servidor Node.js (padrão: 3001)

### CORS
O servidor está configurado para aceitar requisições de qualquer origem em desenvolvimento. Para produção, configure adequadamente.

## 🧪 Testando a API

### Teste de Saúde
```bash
curl http://localhost:3001/api/health
```

### Criar um Livro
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

## 📝 Logs

O servidor registra logs no console para:
- Conexão com o banco de dados
- Requisições recebidas
- Erros e exceções

## 🚨 Solução de Problemas

### Erro de Conexão com Banco
- Verifique se o SQL Server está rodando
- Confirme as credenciais no arquivo `.env`
- Teste a conexão manualmente

### Erro de Porta
- Verifique se a porta 3001 não está sendo usada
- Altere a porta no arquivo `.env` se necessário

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

## 👥 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.
