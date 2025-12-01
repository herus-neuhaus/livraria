import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Book, Client, Loan, NewLoan } from '@/types/library';
import { getBooks, getClients, getLoans, createLoan, returnLoan } from '@/services/api';
import { Plus, RotateCcw, FileText, Calendar, User, BookOpen } from 'lucide-react';

// Componente do formulário separado para evitar recriações
const LoanForm = ({ 
  formData, 
  setFormData, 
  onSubmit, 
  onCancel, 
  clients, 
  availableBooks 
}: {
  formData: NewLoan;
  setFormData: (data: NewLoan) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  clients: Client[];
  availableBooks: Book[];
}) => {
  const selectedClient = clients.find(c => c.id === formData.cliente_id);
  const selectedBook = availableBooks.find(b => b.id === formData.livro_id);
  
  const canCreateLoan = selectedClient && selectedBook && formData.dataDevolucaoPrevista;

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="cliente">Cliente</Label>
        <Select 
          value={formData.cliente_id.toString()} 
          onValueChange={(value) => setFormData({ ...formData, cliente_id: parseInt(value) })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione um cliente" />
          </SelectTrigger>
          <SelectContent>
            {clients.map((client) => (
              <SelectItem key={client.id} value={client.id.toString()}>
                {client.nome} - {client.email}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="livro">Livro</Label>
        <Select 
          value={formData.livro_id.toString()} 
          onValueChange={(value) => setFormData({ ...formData, livro_id: parseInt(value) })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione um livro" />
          </SelectTrigger>
          <SelectContent>
            {availableBooks.map((book) => (
              <SelectItem key={book.id} value={book.id.toString()}>
                {book.titulo} - {book.autor} ({book.quantidade} disponível)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dataDevolucaoPrevista">Data de Devolução Prevista</Label>
        <input
          type="date"
          id="dataDevolucaoPrevista"
          value={formData.dataDevolucaoPrevista}
          onChange={(e) => setFormData({ ...formData, dataDevolucaoPrevista: e.target.value })}
          min={new Date().toISOString().split('T')[0]}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          required
        />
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
              <span>Autor:</span>
              <span>{selectedBook.autor}</span>
            </div>
            <div className="flex justify-between">
              <span>Estoque disponível:</span>
              <span className="font-medium">{selectedBook.quantidade} unidades</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-2 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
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

export const Loans = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState<NewLoan>({
    livro_id: 0,
    cliente_id: 0,
    dataDevolucaoPrevista: ''
  });
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = useCallback(async () => {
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
  }, [toast]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createLoan(formData);
      toast({
        title: "Sucesso",
        description: "Empréstimo realizado com sucesso"
      });
      
      setFormData({ livro_id: 0, cliente_id: 0, dataDevolucaoPrevista: '' });
      setIsCreateDialogOpen(false);
      loadData();
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message || "Erro ao realizar empréstimo",
        variant: "destructive"
      });
    }
  }, [formData, toast, loadData]);

  const handleReturn = useCallback(async (loanId: number) => {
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
  }, [toast, loadData]);

  const handleCancel = useCallback(() => {
    setIsCreateDialogOpen(false);
    setFormData({ livro_id: 0, cliente_id: 0, dataDevolucaoPrevista: '' });
  }, []);

  const availableBooks = books.filter(book => book.disponivel && book.quantidade > 0);
  const activeLoans = loans.filter(loan => !loan.devolvido);
  const returnedLoans = loans.filter(loan => loan.devolvido);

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
          <span className="text-sm">{loan.cliente_nome || `Cliente #${loan.cliente_id}`}</span>
        </div>
        <div className="flex items-center space-x-2">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{loan.livro_titulo || `Livro #${loan.livro_id}`}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">
            Empréstimo: {new Date(loan.dataEmprestimo).toLocaleDateString('pt-BR')}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-warning" />
          <span className="text-sm text-warning">
            Devolução prevista: {new Date(loan.dataDevolucaoPrevista).toLocaleDateString('pt-BR')}
          </span>
        </div>
        {loan.dataDevolucaoReal && (
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-success" />
            <span className="text-sm text-success">
              Devolução: {new Date(loan.dataDevolucaoReal).toLocaleDateString('pt-BR')}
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
            <LoanForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              clients={clients}
              availableBooks={availableBooks}
            />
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