import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Book, Client, Loan } from '@/types/library';
import { getBooks, getClients, getLoans } from '@/services/api';
import { BookOpen, Users, FileText, TrendingUp } from 'lucide-react';

interface DashboardStats {
  totalBooks: number;
  totalClients: number;
  activeLoans: number;
  totalBooksAvailable: number;
}

interface DashboardProps {
  onSectionChange: (section: string) => void;
}

export const Dashboard = ({ onSectionChange }: DashboardProps) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalBooks: 0,
    totalClients: 0,
    activeLoans: 0,
    totalBooksAvailable: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [books, clients, loans] = await Promise.all([
          getBooks(),
          getClients(),
          getLoans()
        ]);

        const activeLoans = loans.filter(loan => !loan.devolvido).length;
        const totalBooksAvailable = books.filter(book => book.disponivel && book.quantidade > 0).length;

        setStats({
          totalBooks: books.length,
          totalClients: clients.length,
          activeLoans,
          totalBooksAvailable
        });
      } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  const statsCards = [
    {
      title: 'Total de Livros',
      value: stats.totalBooks,
      icon: BookOpen,
      color: 'text-primary'
    },
    {
      title: 'Clientes Cadastrados',
      value: stats.totalClients,
      icon: Users,
      color: 'text-info'
    },
    {
      title: 'Empréstimos Ativos',
      value: stats.activeLoans,
      icon: FileText,
      color: 'text-warning'
    },
    {
      title: 'Livros Disponíveis',
      value: stats.totalBooksAvailable,
      icon: TrendingUp,
      color: 'text-success'
    }
  ];

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'novo-livro':
        onSectionChange('books');
        break;
      case 'novo-cliente':
        onSectionChange('clients');
        break;
      case 'emprestimo':
        onSectionChange('loans');
        break;
      case 'relatorios':
        onSectionChange('reports');
        break;
      default:
        break;
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-muted rounded w-1/3"></div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Visão geral do sistema de controle de livraria
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="p-6 border border-border hover:shadow-secondary transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold mt-2">
                    {card.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-secondary ${card.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleQuickAction('novo-livro')}
              className="p-4 bg-gradient-primary rounded-lg text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer"
            >
              <BookOpen className="h-6 w-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Novo Livro</span>
            </button>
            <button 
              onClick={() => handleQuickAction('novo-cliente')}
              className="p-4 bg-gradient-accent rounded-lg text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Users className="h-6 w-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Novo Cliente</span>
            </button>
            <button 
              onClick={() => handleQuickAction('emprestimo')}
              className="p-4 bg-gradient-secondary rounded-lg text-foreground hover:opacity-90 transition-opacity cursor-pointer"
            >
              <FileText className="h-6 w-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Empréstimo</span>
            </button>
            <button 
              onClick={() => handleQuickAction('relatorios')}
              className="p-4 bg-gradient-secondary rounded-lg text-foreground hover:opacity-90 transition-opacity cursor-pointer"
            >
              <TrendingUp className="h-6 w-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Relatórios</span>
            </button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Estatísticas do Sistema</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
              <span className="text-sm font-medium">Taxa de Empréstimos</span>
              <span className="text-sm font-bold text-primary">
                {stats.totalBooks > 0 ? Math.round((stats.activeLoans / stats.totalBooks) * 100) : 0}%
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
              <span className="text-sm font-medium">Livros Disponíveis</span>
              <span className="text-sm font-bold text-info">
                {stats.totalBooks > 0 ? Math.round((stats.totalBooksAvailable / stats.totalBooks) * 100) : 0}%
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-secondary rounded-lg">
              <span className="text-sm font-medium">Sistema Ativo</span>
              <span className="text-sm font-bold text-success">Online</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};