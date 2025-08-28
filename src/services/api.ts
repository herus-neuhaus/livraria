import { Book, Client, Loan, NewBook, NewClient, NewLoan } from '@/types/library';

// Mock data - substitua pelas suas chamadas de API
let mockBooks: Book[] = [
  {
    id: 1,
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    preco: 40.00,
    quantidade: 5,
    creditos: 20
  },
  {
    id: 2,
    titulo: "O Cortiço",
    autor: "Aluísio Azevedo",
    preco: 35.00,
    quantidade: 3,
    creditos: 18
  }
];

let mockClients: Client[] = [
  {
    id: 1,
    nome: "João Silva",
    email: "joao@email.com",
    telefone: "(11) 99999-9999",
    creditos: 50,
    limite_creditos: 100
  },
  {
    id: 2,
    nome: "Maria Santos",
    email: "maria@email.com",
    telefone: "(11) 88888-8888",
    creditos: 30,
    limite_creditos: 80
  }
];

let mockLoans: Loan[] = [
  {
    id: 1,
    id_cliente: 1,
    id_livro: 1,
    data_emprestimo: "2024-01-15T10:00:00",
    data_devolucao: null
  }
];

// Funções para Livros
export const getBooks = async (): Promise<Book[]> => {
  // Substitua por: return await fetch('/api/books').then(res => res.json());
  return new Promise(resolve => setTimeout(() => resolve(mockBooks), 500));
};

export const createBook = async (book: NewBook): Promise<Book> => {
  // Substitua por: return await fetch('/api/books', { method: 'POST', body: JSON.stringify(book) });
  const newBook: Book = {
    id: Date.now(),
    ...book,
    creditos: Math.floor(book.preco / 2)
  };
  mockBooks.push(newBook);
  return new Promise(resolve => setTimeout(() => resolve(newBook), 500));
};

export const updateBook = async (id: number, book: Partial<Book>): Promise<Book> => {
  // Substitua por: return await fetch(`/api/books/${id}`, { method: 'PUT', body: JSON.stringify(book) });
  const index = mockBooks.findIndex(b => b.id === id);
  if (index !== -1) {
    mockBooks[index] = { ...mockBooks[index], ...book };
    if (book.preco) {
      mockBooks[index].creditos = Math.floor(book.preco / 2);
    }
  }
  return new Promise(resolve => setTimeout(() => resolve(mockBooks[index]), 500));
};

export const deleteBook = async (id: number): Promise<void> => {
  // Substitua por: return await fetch(`/api/books/${id}`, { method: 'DELETE' });
  mockBooks = mockBooks.filter(b => b.id !== id);
  return new Promise(resolve => setTimeout(() => resolve(), 500));
};

// Funções para Clientes
export const getClients = async (): Promise<Client[]> => {
  // Substitua por: return await fetch('/api/clients').then(res => res.json());
  return new Promise(resolve => setTimeout(() => resolve(mockClients), 500));
};

export const createClient = async (client: NewClient): Promise<Client> => {
  // Substitua por: return await fetch('/api/clients', { method: 'POST', body: JSON.stringify(client) });
  const newClient: Client = {
    id: Date.now(),
    ...client
  };
  mockClients.push(newClient);
  return new Promise(resolve => setTimeout(() => resolve(newClient), 500));
};

export const updateClient = async (id: number, client: Partial<Client>): Promise<Client> => {
  // Substitua por: return await fetch(`/api/clients/${id}`, { method: 'PUT', body: JSON.stringify(client) });
  const index = mockClients.findIndex(c => c.id === id);
  if (index !== -1) {
    mockClients[index] = { ...mockClients[index], ...client };
  }
  return new Promise(resolve => setTimeout(() => resolve(mockClients[index]), 500));
};

export const deleteClient = async (id: number): Promise<void> => {
  // Substitua por: return await fetch(`/api/clients/${id}`, { method: 'DELETE' });
  mockClients = mockClients.filter(c => c.id !== id);
  return new Promise(resolve => setTimeout(() => resolve(), 500));
};

// Funções para Empréstimos
export const getLoans = async (): Promise<Loan[]> => {
  // Substitua por: return await fetch('/api/loans').then(res => res.json());
  const loansWithDetails = mockLoans.map(loan => ({
    ...loan,
    cliente: mockClients.find(c => c.id === loan.id_cliente),
    livro: mockBooks.find(b => b.id === loan.id_livro)
  }));
  return new Promise(resolve => setTimeout(() => resolve(loansWithDetails), 500));
};

export const createLoan = async (loan: NewLoan): Promise<Loan> => {
  // Substitua por: return await fetch('/api/loans', { method: 'POST', body: JSON.stringify(loan) });
  const client = mockClients.find(c => c.id === loan.id_cliente);
  const book = mockBooks.find(b => b.id === loan.id_livro);
  
  if (!client || !book) {
    throw new Error('Cliente ou livro não encontrado');
  }
  
  if (client.creditos < book.creditos) {
    throw new Error('Cliente não possui créditos suficientes');
  }
  
  if (book.quantidade <= 0) {
    throw new Error('Livro indisponível em estoque');
  }
  
  // Atualizar créditos do cliente e estoque do livro
  client.creditos -= book.creditos;
  book.quantidade -= 1;
  
  const newLoan: Loan = {
    id: Date.now(),
    ...loan,
    data_emprestimo: new Date().toISOString(),
    data_devolucao: null
  };
  
  mockLoans.push(newLoan);
  return new Promise(resolve => setTimeout(() => resolve(newLoan), 500));
};

export const returnLoan = async (id: number): Promise<Loan> => {
  // Substitua por: return await fetch(`/api/loans/${id}/return`, { method: 'POST' });
  const loanIndex = mockLoans.findIndex(l => l.id === id);
  if (loanIndex === -1) {
    throw new Error('Empréstimo não encontrado');
  }
  
  const loan = mockLoans[loanIndex];
  const client = mockClients.find(c => c.id === loan.id_cliente);
  const book = mockBooks.find(b => b.id === loan.id_livro);
  
  if (client && book) {
    // Devolver créditos para o cliente e aumentar estoque
    client.creditos += book.creditos;
    book.quantidade += 1;
  }
  
  // Marcar como devolvido
  mockLoans[loanIndex].data_devolucao = new Date().toISOString();
  
  return new Promise(resolve => setTimeout(() => resolve(mockLoans[loanIndex]), 500));
};