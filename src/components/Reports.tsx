import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Book, Client, Loan } from '@/types/library';
import { getBooks, getClients, getLoans } from '@/services/api';
import { BookOpen, Users, FileText, TrendingUp, Download, Calendar } from 'lucide-react';

export const Reports = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [booksData, clientsData, loansData] = await Promise.all([
        getBooks(),
        getClients(),
        getLoans()
      ]);
      setBooks(booksData);
      setClients(clientsData);
      setLoans(loansData);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const activeLoans = loans.filter(loan => !loan.devolvido);
  const returnedLoans = loans.filter(loan => loan.devolvido);

  const booksByAuthor = books.reduce((acc, book) => {
    acc[book.autor] = (acc[book.autor] || 0) + book.quantidade;
    return acc;
  }, {} as Record<string, number>);

  const topAuthors = Object.entries(booksByAuthor)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  const lowStockBooks = books.filter(book => book.quantidade <= 2);
  const topClients = clients
    .sort((a, b) => b.id - a.id) // Ordenar por ID como alternativa
    .slice(0, 5);

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
              <div className="space-y-2">
                <div className="h-3 bg-muted rounded"></div>
                <div className="h-3 bg-muted rounded w-3/4"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Relatórios</h1>
          <p className="text-muted-foreground">
            Análises e estatísticas do sistema
          </p>
        </div>
        <Button variant="outline" className="space-x-2">
          <Download className="h-4 w-4" />
          <span>Exportar Relatórios</span>
        </Button>
      </div>

      {/* Estatísticas Gerais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total de Livros</p>
              <p className="text-2xl font-bold">{books.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Clientes Ativos</p>
              <p className="text-2xl font-bold">{clients.length}</p>
            </div>
            <Users className="h-8 w-8 text-info" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Empréstimos Ativos</p>
              <p className="text-2xl font-bold">{activeLoans.length}</p>
            </div>
            <FileText className="h-8 w-8 text-warning" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Taxa de Retorno</p>
              <p className="text-2xl font-bold">
                {loans.length > 0 ? Math.round((returnedLoans.length / loans.length) * 100) : 0}%
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-success" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lista de Livros */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Acervo de Livros</h3>
            <Badge variant="outline">{books.length} livros</Badge>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {books.map((book) => (
              <div key={book.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="font-medium">{book.titulo}</p>
                  <p className="text-sm text-muted-foreground">{book.autor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">ISBN: {book.isbn}</p>
                  <p className={`text-sm ${book.quantidade > 0 ? 'text-success' : 'text-destructive'}`}>
                    {book.quantidade} em estoque
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Lista de Clientes */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Clientes Cadastrados</h3>
            <Badge variant="outline">{clients.length} clientes</Badge>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {clients.map((client) => (
              <div key={client.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="font-medium">{client.nome}</p>
                  <p className="text-sm text-muted-foreground">{client.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-info">{client.telefone}</p>
                  <p className="text-sm text-muted-foreground">
                    {client.endereco}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Empréstimos Ativos */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Empréstimos Ativos</h3>
            <Badge variant="outline">{activeLoans.length} ativos</Badge>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {activeLoans.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum empréstimo ativo
              </p>
            ) : (
              activeLoans.map((loan) => (
                <div key={loan.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <div>
                    <p className="font-medium">{loan.cliente_nome || `Cliente #${loan.cliente_id}`}</p>
                    <p className="text-sm text-muted-foreground">{loan.livro_titulo || `Livro #${loan.livro_id}`}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-warning">Ativo</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(loan.dataEmprestimo).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Histórico de Devoluções */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Devoluções Recentes</h3>
            <Badge variant="outline">{returnedLoans.length} devolvidos</Badge>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {returnedLoans.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhuma devolução registrada
              </p>
            ) : (
              returnedLoans.slice(-10).reverse().map((loan) => (
                <div key={loan.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <div>
                    <p className="font-medium">{loan.cliente_nome || `Cliente #${loan.cliente_id}`}</p>
                    <p className="text-sm text-muted-foreground">{loan.livro_titulo || `Livro #${loan.livro_id}`}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-success">Devolvido</p>
                    <p className="text-sm text-muted-foreground">
                      {loan.dataDevolucaoReal && new Date(loan.dataDevolucaoReal).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Estatísticas Avançadas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Top Autores por Estoque</h3>
          <div className="space-y-3">
            {topAuthors.map(([author, count], index) => (
              <div key={author} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    #{index + 1}
                  </span>
                  <span className="text-sm">{author}</span>
                </div>
                <Badge variant="outline">{count} livros</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Livros com Estoque Baixo</h3>
          <div className="space-y-3">
            {lowStockBooks.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">
                Todos os livros têm estoque adequado
              </p>
            ) : (
              lowStockBooks.map((book) => (
                <div key={book.id} className="flex items-center justify-between">
                  <span className="text-sm">{book.titulo}</span>
                  <Badge variant="destructive">{book.quantidade} restantes</Badge>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Top Clientes por ID</h3>
          <div className="space-y-3">
            {topClients.map((client, index) => (
              <div key={client.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    #{index + 1}
                  </span>
                  <span className="text-sm">{client.nome}</span>
                </div>
                <Badge variant="outline">ID: {client.id}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};