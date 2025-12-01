-- Script para criar o banco de dados e tabelas da Livraria
-- Execute este script no SQL Server Management Studio ou Azure Data Studio

-- Criar banco de dados (se não existir)
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'Livraria')
BEGIN
    CREATE DATABASE Livraria;
END
GO

USE Livraria;
GO

-- Criar tabela de Livros
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Livros')
BEGIN
    CREATE TABLE Livros (
        id INT IDENTITY(1,1) PRIMARY KEY,
        titulo NVARCHAR(255) NOT NULL,
        autor NVARCHAR(255) NOT NULL,
        isbn NVARCHAR(20) NOT NULL UNIQUE,
        anoPublicacao INT NOT NULL,
        quantidade INT NOT NULL DEFAULT 1,
        disponivel BIT NOT NULL DEFAULT 1,
        dataCriacao DATETIME2 DEFAULT GETDATE(),
        dataAtualizacao DATETIME2 DEFAULT GETDATE()
    );
END
GO

-- Criar tabela de Clientes
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Clientes')
BEGIN
    CREATE TABLE Clientes (
        id INT IDENTITY(1,1) PRIMARY KEY,
        nome NVARCHAR(255) NOT NULL,
        email NVARCHAR(255) NOT NULL UNIQUE,
        telefone NVARCHAR(20) NOT NULL,
        endereco NVARCHAR(500) NOT NULL,
        dataCriacao DATETIME2 DEFAULT GETDATE(),
        dataAtualizacao DATETIME2 DEFAULT GETDATE()
    );
END
GO

-- Criar tabela de Empréstimos
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Emprestimos')
BEGIN
    CREATE TABLE Emprestimos (
        id INT IDENTITY(1,1) PRIMARY KEY,
        livro_id INT NOT NULL,
        cliente_id INT NOT NULL,
        dataEmprestimo DATE NOT NULL DEFAULT GETDATE(),
        dataDevolucaoPrevista DATE NOT NULL,
        dataDevolucaoReal DATE NULL,
        devolvido BIT NOT NULL DEFAULT 0,
        dataCriacao DATETIME2 DEFAULT GETDATE(),
        dataAtualizacao DATETIME2 DEFAULT GETDATE(),
        FOREIGN KEY (livro_id) REFERENCES Livros(id),
        FOREIGN KEY (cliente_id) REFERENCES Clientes(id)
    );
END
GO

-- Criar índices para melhor performance
CREATE INDEX IX_Livros_Titulo ON Livros(titulo);
CREATE INDEX IX_Livros_Autor ON Livros(autor);
CREATE INDEX IX_Livros_ISBN ON Livros(isbn);
CREATE INDEX IX_Clientes_Nome ON Clientes(nome);
CREATE INDEX IX_Clientes_Email ON Clientes(email);
CREATE INDEX IX_Emprestimos_Cliente ON Emprestimos(cliente_id);
CREATE INDEX IX_Emprestimos_Livro ON Emprestimos(livro_id);
CREATE INDEX IX_Emprestimos_Data ON Emprestimos(dataEmprestimo);

-- Inserir dados de exemplo (opcional)
-- Livros
IF NOT EXISTS (SELECT * FROM Livros WHERE isbn = '9788535902778')
BEGIN
    INSERT INTO Livros (titulo, autor, isbn, anoPublicacao, quantidade, disponivel) VALUES
    ('Dom Casmurro', 'Machado de Assis', '9788535902778', 1899, 5, 1),
    ('O Cortiço', 'Aluísio Azevedo', '9788535909555', 1890, 3, 1),
    ('Grande Sertão: Veredas', 'Guimarães Rosa', '9788535909555', 1956, 2, 1);
END

-- Clientes
IF NOT EXISTS (SELECT * FROM Clientes WHERE email = 'joao@email.com')
BEGIN
    INSERT INTO Clientes (nome, email, telefone, endereco) VALUES
    ('João Silva', 'joao@email.com', '(11) 99999-9999', 'Rua das Flores, 123 - São Paulo/SP'),
    ('Maria Santos', 'maria@email.com', '(11) 88888-8888', 'Av. Paulista, 456 - São Paulo/SP'),
    ('Pedro Costa', 'pedro@email.com', '(11) 77777-7777', 'Rua Augusta, 789 - São Paulo/SP');
END
GO

PRINT 'Banco de dados e tabelas criados com sucesso!';
PRINT 'Lembre-se de configurar as variáveis de ambiente no arquivo .env';
