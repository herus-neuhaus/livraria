export interface Book {
  id: number;
  titulo: string;
  autor: string;
  preco: number;
  quantidade: number;
  creditos: number; // calculado automaticamente como metade do preço
}

export interface Client {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  creditos: number; // saldo de créditos que o cliente possui
  limite_creditos: number; // máximo de créditos que o cliente pode gastar
}

export interface Loan {
  id: number;
  id_cliente: number;
  id_livro: number;
  data_emprestimo: string;
  data_devolucao: string | null;
  cliente?: Client;
  livro?: Book;
}

export interface NewBook {
  titulo: string;
  autor: string;
  preco: number;
  quantidade: number;
}

export interface NewClient {
  nome: string;
  email: string;
  telefone: string;
  creditos: number;
  limite_creditos: number;
}

export interface NewLoan {
  id_cliente: number;
  id_livro: number;
}