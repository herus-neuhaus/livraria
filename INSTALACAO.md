# 🚀 Guia de Instalação Rápida - Sistema de Livraria

## ⚡ Instalação em 5 Passos

### 1️⃣ Preparar o Ambiente

# Verificar se o Node.js está instalado

node --version # Deve ser 16+
npm --version # Deve ser 8+

# Verificar se o SQL Server está rodando

# Abra o SQL Server Management Studio e conecte

### 2️⃣ Configurar o Banco de Dados

# No SQL Server Management Studio:

# 1. Conectar ao servidor

# 2. Executar o arquivo: backend/database.sql

# 3. Verificar se o banco 'Livraria' foi criado

### 3️⃣ Configurar o Backend

cd backend

# Instalar dependências

npm install

# Configurar variáveis de ambiente

# Copiar env.example para .env e ajustar:

DB_SERVER=localhost
DB_DATABASE=Livraria
DB_USER=sa
DB_PASSWORD=SuaSenha123
DB_PORT=1433
PORT=3001

# Iniciar o servidor

npm run dev

### 4️⃣ Configurar o Frontend

# Em outro terminal, voltar para a raiz

cd ..

# Instalar dependências

npm install

# Iniciar o frontend

npm run dev

### 5️⃣ Testar o Sistema

# Backend: http://localhost:3001

# Frontend: http://localhost:5173

# Teste rápido da API:

curl http://localhost:3001/api/health

## 🔧 Configurações Detalhadas

### Banco de Dados SQL Server

- **Versão**: SQL Server 2019+ ou Azure SQL
- **Autenticação**: SQL Server Authentication
- **Usuário**: sa (ou criar um usuário específico)
- **Porta**: 1433 (padrão)

### Variáveis de Ambiente (.env)

# Banco de Dados

DB_SERVER=localhost
DB_DATABASE=Livraria
DB_USER=sa
DB_PASSWORD=SuaSenha123
DB_PORT=1433

# Servidor

PORT=3001
NODE_ENV=development

### Portas Utilizadas

- **Backend**: 3001
- **Frontend**: 5173
- **SQL Server**: 1433

## 🚨 Solução de Problemas Comuns

### Erro: "Cannot connect to SQL Server"

# Verificar se o SQL Server está rodando

# Verificar credenciais no .env

# Testar conexão manual no SSMS

### Erro: "Port already in use"

# Verificar processos nas portas

netstat -ano | findstr :3001
netstat -ano | findstr :5173

# Matar processo se necessário

taskkill /PID <PID> /F

### Erro: "CORS policy"

# Verificar se o backend está rodando na porta 3001

# Verificar se o CORS está habilitado

# Verificar se as URLs estão corretas

## 📱 Testando as Funcionalidades

### 1. Cadastrar um Livro

- Acesse: http://localhost:5173
- Vá para "Livros"
- Clique em "Novo Livro"
- Preencha os dados e salve

### 2. Cadastrar um Cliente

- Vá para "Clientes"
- Clique em "Novo Cliente"
- Preencha os dados e salve

### 3. Realizar um Empréstimo

- Vá para "Empréstimos"
- Clique em "Novo Empréstimo"
- Selecione cliente e livro
- Defina data de devolução

### 4. Verificar Dashboard

- Vá para "Dashboard"
- Verifique as estatísticas
- Confirme se os números estão corretos

## 🔄 Comandos Úteis

### Desenvolvimento

# Backend (com auto-reload)

cd backend && npm run dev

# Frontend (com auto-reload)

npm run dev

# Ambos rodando simultaneamente

# Terminal 1: cd backend && npm run dev

# Terminal 2: npm run dev

### Produção

# Backend

cd backend && npm start

# Frontend

npm run build

# Servir a pasta dist

### Manutenção

# Limpar node_modules

rm -rf node_modules backend/node_modules
npm install
cd backend && npm install

# Verificar logs

# Backend: console do terminal

# Frontend: console do navegador (F12)

## 📊 Verificação de Instalação

### ✅ Checklist de Verificação

- [ ] SQL Server rodando
- [ ] Banco 'Livraria' criado
- [ ] Tabelas criadas (Livros, Clientes, Emprestimos)
- [ ] Backend rodando na porta 3001
- [ ] Frontend rodando na porta 5173
- [ ] API respondendo (/api/health)
- [ ] Interface carregando
- [ ] Cadastro de livros funcionando
- [ ] Cadastro de clientes funcionando
- [ ] Sistema de empréstimos funcionando

### 🧪 Testes Automatizados

# Teste da API

curl -X GET http://localhost:3001/api/books
curl -X GET http://localhost:3001/api/clients
curl -X GET http://localhost:3001/api/loans

# Teste do frontend

# Abrir http://localhost:5173 no navegador

# Verificar se não há erros no console (F12)

## 🆘 Suporte

### Logs Importantes

- **Backend**: Console do terminal onde rodou `npm run dev`
- **Frontend**: Console do navegador (F12 → Console)
- **Banco**: SQL Server Management Studio

### Recursos de Ajuda

- README.md - Documentação completa
- backend/README.md - Documentação do backend
- backend/database.sql - Script do banco
- backend/env.example - Exemplo de configuração

---

**🎯 Sistema pronto para uso após completar todos os passos!**

```

```
