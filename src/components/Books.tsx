import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Book, NewBook } from '@/types/library';
import { getBooks, createBook, updateBook, deleteBook } from '@/services/api';
import { Plus, Edit, Trash2, BookOpen, Search } from 'lucide-react';

// Componente do formulário separado para evitar recriações
const BookForm = ({ 
  formData, 
  setFormData, 
  onSubmit, 
  onCancel, 
  isEditing 
}: {
  formData: NewBook;
  setFormData: (data: NewBook) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  isEditing: boolean;
}) => (
  <form onSubmit={onSubmit} className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="titulo">Título</Label>
        <Input
          id="titulo"
          value={formData.titulo}
          onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="autor">Autor</Label>
        <Input
          id="autor"
          value={formData.autor}
          onChange={(e) => setFormData({ ...formData, autor: e.target.value })}
          required
        />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="isbn">ISBN</Label>
        <Input
          id="isbn"
          value={formData.isbn}
          onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="anoPublicacao">Ano de Publicação</Label>
        <Input
          id="anoPublicacao"
          type="number"
          min="1900"
          max={new Date().getFullYear() + 1}
          value={formData.anoPublicacao}
          onChange={(e) => setFormData({ ...formData, anoPublicacao: parseInt(e.target.value) || new Date().getFullYear() })}
          required
        />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="quantidade">Quantidade</Label>
        <Input
          id="quantidade"
          type="number"
          min="0"
          value={formData.quantidade}
          onChange={(e) => setFormData({ ...formData, quantidade: parseInt(e.target.value) || 0 })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="disponivel">Disponível</Label>
        <select
          id="disponivel"
          value={formData.disponivel ? 'true' : 'false'}
          onChange={(e) => setFormData({ ...formData, disponivel: e.target.value === 'true' })}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          required
        >
          <option value="true">Sim</option>
          <option value="false">Não</option>
        </select>
      </div>
    </div>
    <div className="flex justify-end space-x-2 pt-4">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
      >
        Cancelar
      </Button>
      <Button type="submit">
        {isEditing ? 'Atualizar' : 'Criar'} Livro
      </Button>
    </div>
  </form>
);

export const Books = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<NewBook>({
    titulo: '',
    autor: '',
    isbn: '',
    anoPublicacao: new Date().getFullYear(),
    quantidade: 1,
    disponivel: true
  });
  const { toast } = useToast();

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao carregar livros",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await updateBook(editingBook.id, formData);
        toast({
          title: "Sucesso",
          description: "Livro atualizado com sucesso"
        });
      } else {
        await createBook(formData);
        toast({
          title: "Sucesso",
          description: "Livro criado com sucesso"
        });
      }
      
      setFormData({ titulo: '', autor: '', isbn: '', anoPublicacao: new Date().getFullYear(), quantidade: 1, disponivel: true });
      setEditingBook(null);
      setIsCreateDialogOpen(false);
      loadBooks();
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar livro",
        variant: "destructive"
      });
    }
  }, [editingBook, formData, toast, loadBooks]);

  const handleDelete = useCallback(async (id: number) => {
    if (confirm('Tem certeza que deseja excluir este livro?')) {
      try {
        await deleteBook(id);
        toast({
          title: "Sucesso",
          description: "Livro excluído com sucesso"
        });
        loadBooks();
      } catch (error) {
        toast({
          title: "Erro",
          description: "Erro ao excluir livro",
          variant: "destructive"
        });
      }
    }
  }, [toast, loadBooks]);

  const handleEdit = useCallback((book: Book) => {
    setEditingBook(book);
    setFormData({
      titulo: book.titulo,
      autor: book.autor,
      isbn: book.isbn,
      anoPublicacao: book.anoPublicacao,
      quantidade: book.quantidade,
      disponivel: book.disponivel
    });
    setIsCreateDialogOpen(true);
  }, []);

  const handleCancel = useCallback(() => {
    setIsCreateDialogOpen(false);
    setEditingBook(null);
    setFormData({ titulo: '', autor: '', isbn: '', anoPublicacao: new Date().getFullYear(), quantidade: 1, disponivel: true });
  }, []);

  const filteredBooks = books.filter(book =>
    book.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Livros</h1>
          <p className="text-muted-foreground">
            Cadastre e gerencie o acervo da livraria
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary shadow-primary">
              <Plus className="mr-2 h-4 w-4" />
              Novo Livro
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingBook ? 'Editar Livro' : 'Criar Novo Livro'}
              </DialogTitle>
            </DialogHeader>
            <BookForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isEditing={!!editingBook}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center space-x-2">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por título, autor ou ISBN..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="p-6 hover:shadow-secondary transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{book.titulo}</h3>
                    <p className="text-muted-foreground text-sm">{book.autor}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">ISBN:</span>
                  <span className="font-medium font-mono text-sm">{book.isbn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Ano:</span>
                  <span className="font-medium">{book.anoPublicacao}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Estoque:</span>
                  <span className={`font-medium ${book.quantidade > 0 ? 'text-success' : 'text-destructive'}`}>
                    {book.quantidade} unidades
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <span className={`font-medium ${book.disponivel ? 'text-success' : 'text-destructive'}`}>
                    {book.disponivel ? 'Disponível' : 'Indisponível'}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(book)}
                  className="flex-1"
                >
                  <Edit className="mr-2 h-3 w-3" />
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(book.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {!loading && filteredBooks.length === 0 && (
        <Card className="p-12 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nenhum livro encontrado</h3>
          <p className="text-muted-foreground">
            {searchTerm ? 'Tente ajustar sua busca.' : 'Comece criando seu primeiro livro.'}
          </p>
        </Card>
      )}
    </div>
  );
};