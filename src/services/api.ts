import { Book, Client, Loan, NewBook, NewClient, NewLoan } from '@/types/library';

const API_URL = 'http://localhost:3001/api';

// Funções para Livros
export const getBooks = async (): Promise<Book[]> => {
  const res = await fetch(`${API_URL}/books`);
  if (!res.ok) throw new Error('Falha ao listar livros');
  return res.json();
};

export const createBook = async (book: NewBook): Promise<Book> => {
  const res = await fetch(`${API_URL}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  });
  if (!res.ok) throw new Error('Falha ao criar livro');
  return res.json();
};

export const updateBook = async (id: number, book: Partial<Book>): Promise<Book> => {
  const res = await fetch(`${API_URL}/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book)
  });
  if (!res.ok) throw new Error('Falha ao atualizar livro');
  return res.json();
};

export const deleteBook = async (id: number): Promise<void> => {
  const res = await fetch(`${API_URL}/books/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Falha ao excluir livro');
};

// Funções para Clientes
export const getClients = async (): Promise<Client[]> => {
  const res = await fetch(`${API_URL}/clients`);
  if (!res.ok) throw new Error('Falha ao listar clientes');
  return res.json();
};

export const createClient = async (client: NewClient): Promise<Client> => {
  const res = await fetch(`${API_URL}/clients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(client)
  });
  if (!res.ok) throw new Error('Falha ao criar cliente');
  return res.json();
};

export const updateClient = async (id: number, client: Partial<Client>): Promise<Client> => {
  const res = await fetch(`${API_URL}/clients/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(client)
  });
  if (!res.ok) throw new Error('Falha ao atualizar cliente');
  return res.json();
};

export const deleteClient = async (id: number): Promise<void> => {
  const res = await fetch(`${API_URL}/clients/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Falha ao excluir cliente');
};

// Funções para Empréstimos
export const getLoans = async (): Promise<Loan[]> => {
  const res = await fetch(`${API_URL}/loans`);
  if (!res.ok) throw new Error('Falha ao listar empréstimos');
  return res.json();
};

export const createLoan = async (loan: NewLoan): Promise<Loan> => {
  const res = await fetch(`${API_URL}/loans`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(loan)
  });
  if (!res.ok) throw new Error('Falha ao criar empréstimo');
  return res.json();
};

export const returnLoan = async (id: number): Promise<Loan> => {
  const res = await fetch(`${API_URL}/loans/${id}/return`, { method: 'POST' });
  if (!res.ok) throw new Error('Falha ao devolver empréstimo');
  return res.json();
};

// Dashboard e Relatórios
export const getDashboard = async (): Promise<{ totalLivros: number; totalClientes: number; totalEmprestimos: number; ativos: number; }> => {
  const res = await fetch(`${API_URL}/dashboard`);
  if (!res.ok) throw new Error('Falha ao carregar dashboard');
  return res.json();
};

export const getReportTopBooks = async (): Promise<Array<{ id: number; titulo: string; emprestimos: number }>> => {
  const res = await fetch(`${API_URL}/reports/top-books`);
  if (!res.ok) throw new Error('Falha ao carregar relatório de livros');
  return res.json();
};

export const getReportClientsActivity = async (): Promise<Array<{ id: number; nome: string; emprestimos: number }>> => {
  const res = await fetch(`${API_URL}/reports/clients-activity`);
  if (!res.ok) throw new Error('Falha ao carregar relatório de clientes');
  return res.json();
};