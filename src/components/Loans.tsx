import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Book, Client, Loan, NewLoan } from '@/types/library';
import { getBooks, getClients, getLoans, createLoan, returnLoan } from '@/services/api';
import { Plus, RotateCcw, FileText, Calendar, User, BookOpen, CreditCard } from 'lucide-react';

export const Loans = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState<NewLoan>({
    id_cliente: 0,
    id_livro: 0
  });
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [loansData, booksData, clientsData] = await Promise.all([
        getLoans(),
        getBooks(),
        getClients()
      ]);
      setLoans(loansData);
      setBooks(booksData);
      setClients(clientsData);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao carregar dados",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createLoan(formData);
      toast({
        title: "Sucesso",
        description: "Empréstimo realizado com sucesso"
      });
      
      setFormData({ id_cliente: 0, id_livro: 0 });
      setIsCreateDialogOpen(false);
      loadData();
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message || "Erro ao realizar empréstimo",
        variant: "destructive"
      });
    }
  };

  const handleReturn = async (loanId: number) => {
    try {
      await returnLoan(loanId);
      toast({
        title: "Sucesso",
        description: "Livro devolvido com sucesso"
      });
      loadData();
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao devolver livro",
        variant: "destructive"
      });
    }
  };

  const availableBooks = books.filter(book => book.quantidade > 0);
  const activeLoans = loans.filter(loan => !loan.data_devolucao);
  const returnedLoans = loans.filter(loan => loan.data_devolucao);

  const LoanForm = () => {
    const selectedClient = clients.find(c => c.id === formData.id_cliente);
    const selectedBook = books.find(b => b.id === formData.id_livro);
    
    const canCreateLoan = selectedClient && selectedBook && 
      selectedClient.creditos >= selectedBook.creditos;

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="cliente">Cliente</Label>
          <Select 
            value={formData.id_cliente.toString()} 
            onValueChange={(value) => setFormData({ ...formData, id_cliente: parseInt(value) })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione um cliente" />
            </SelectTrigger>
            <SelectContent>
              {clients.map((client) => (
                <SelectItem key={client.id} value={client.id.toString()}>
                  {client.nome} - {client.creditos} créditos
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="livro">Livro</Label>
          <Select 
            value={formData.id_livro.toString()} 
            onValueChange={(value) => setFormData({ ...formData, id_livro: parseInt(value) })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione um livro" />
            </SelectTrigger>
            <SelectContent>
              {availableBooks.map((book) => (
                <SelectItem key={book.id} value={book.id.toString()}>
                  {book.titulo} - {book.creditos} créditos ({book.quantidade} disponível)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedClient && selectedBook && (
          <div className="p-4 bg-secondary rounded-lg space-y-2">
            <h4 className="font-medium">Resumo do Empréstimo</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Cliente:</span>
                <span>{selectedClient.nome}</span>
              </div>
              <div className="flex justify-between">
                <span>Livro:</span>
                <span>{selectedBook.titulo}</span>
              </div>
              <div className="flex justify-between">
                <span>Créditos necessários:</span>
                <span className="font-medium">{selectedBook.creditos}</span>
              </div>
              <div className="flex justify-between">
                <span>Créditos do cliente:</span>
                <span className={selectedClient.creditos >= selectedBook.creditos ? 'text-success' : 'text-destructive'}>
                  {selectedClient.creditos}
                </span>
              </div>
            </div>
            {!canCreateLoan && (
              <p className="text-sm text-destructive mt-2">
                Cliente não possui créditos suficientes!
              </p>
            )}
          </div>
        )}

        <div className="flex justify-end space-x-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setIsCreateDialogOpen(false);
              setFormData({ id_cliente: 0, id_livro: 0 });
            }}
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={!canCreateLoan}>
            Realizar Empréstimo
          </Button>
        </div>
      </form>
    );
  };

  const LoanCard = ({ loan, isActive }: { loan: Loan; isActive: boolean }) => (
    <Card className="p-6 hover:shadow-secondary transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${isActive ? 'bg-warning/10' : 'bg-success/10'}`}>
            <FileText className={`h-5 w-5 ${isActive ? 'text-warning' : 'text-success'}`} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Empréstimo #{loan.id}</h3>
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? 'Ativo' : 'Devolvido'}
            </Badge>
          </div>
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{loan.cliente?.nome}</span>
        </div>
        <div className="flex items-center space-x-2">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{loan.livro?.titulo}</span>
        </div>
        <div className="flex items-center space-x-2">
          <CreditCard className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{loan.livro?.creditos} créditos</span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">
            Empréstimo: {new Date(loan.data_emprestimo).toLocaleDateString('pt-BR')}
          </span>
        </div>
        {loan.data_devolucao && (
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-success" />
            <span className="text-sm text-success">
              Devolução: {new Date(loan.data_devolucao).toLocaleDateString('pt-BR')}
            </span>
          </div>
        )}
      </div>

      {isActive && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleReturn(loan.id)}
          className="w-full"
        >
          <RotateCcw className="mr-2 h-3 w-3" />
          Devolver Livro
        </Button>
      )}
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Empréstimos</h1>
          <p className="text-muted-foreground">
            Controle empréstimos e devoluções de livros
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-secondary shadow-secondary">
              <Plus className="mr-2 h-4 w-4" />
              Novo Empréstimo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Realizar Empréstimo</DialogTitle>
            </DialogHeader>
            <LoanForm />
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-muted rounded w-1/2 mb-4"></div>
              <div className="h-3 bg-muted rounded w-1/4"></div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Empréstimos Ativos */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <h2 className="text-xl font-semibold">Empréstimos Ativos</h2>
              <Badge variant="outline">{activeLoans.length}</Badge>
            </div>
            
            {activeLoans.length === 0 ? (
              <Card className="p-8 text-center">
                <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Nenhum empréstimo ativo</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeLoans.map((loan) => (
                  <LoanCard key={loan.id} loan={loan} isActive={true} />
                ))}
              </div>
            )}
          </div>

          {/* Empréstimos Devolvidos */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <h2 className="text-xl font-semibold">Histórico de Devoluções</h2>
              <Badge variant="outline">{returnedLoans.length}</Badge>
            </div>
            
            {returnedLoans.length === 0 ? (
              <Card className="p-8 text-center">
                <RotateCcw className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Nenhuma devolução registrada</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {returnedLoans.slice(0, 6).map((loan) => (
                  <LoanCard key={loan.id} loan={loan} isActive={false} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};