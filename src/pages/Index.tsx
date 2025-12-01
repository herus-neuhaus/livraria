import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/components/Dashboard';
import { Books } from '@/components/Books';
import { Clients } from '@/components/Clients';
import { Loans } from '@/components/Loans';
import { Reports } from '@/components/Reports';

const Index = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'books':
        return <Books />;
      case 'clients':
        return <Clients />;
      case 'loans':
        return <Loans />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard onSectionChange={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background dark">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="md:ml-64 min-h-screen">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
