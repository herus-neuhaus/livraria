export interface Book {
  id: number;
  titulo: string;
  autor: string;
  isbn: string;
  anoPublicacao: number;
  quantidade: number;
  disponivel: boolean;
}

export interface Client {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
}

export interface Loan {
  id: number;
  livro_id: number;
  cliente_id: number;
  dataEmprestimo: string;
  dataDevolucaoPrevista: string;
  dataDevolucaoReal?: string;
  devolvido: boolean;
  livro_titulo?: string;
  cliente_nome?: string;
}

export interface NewBook {
  titulo: string;
  autor: string;
  isbn: string;
  anoPublicacao: number;
  quantidade: number;
  disponivel?: boolean;
}

export interface NewClient {
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
}

export interface NewLoan {
  livro_id: number;
  cliente_id: number;
  dataEmprestimo?: string;
  dataDevolucaoPrevista: string;
}