import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import VendorHeader from './vendor/VendorHeader';
import VendorDashboard from './vendor/VendorDashboard';
import VendorPlans from './vendor/VendorPlans';
import VendorPlanUpload from './vendor/VendorPlanUpload';
import VendorSales from './vendor/VendorSales';
import VendorMessages from './vendor/VendorMessages';
import VendorProfile from './vendor/VendorProfile';
import VendorPayments from './vendor/VendorPayments';
import AuthModal from './auth/AuthModal';

// Types
interface Plan {
  id: string;
  title: string;
  description: string;
  category: string;
  surface: number;
  price: number;
  vendorId: string;
  vendorName: string;
  images: string[];
  files: { type: string; url: string; size: string }[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  views: number;
  downloads: number;
  sales: number;
  rating: number;
  revenue: number;
}

interface Sale {
  id: string;
  planId: string;
  planTitle: string;
  buyerName: string;
  amount: number;
  commission: number;
  vendorAmount: number;
  date: string;
  status: 'completed' | 'pending' | 'processing';
}

interface Message {
  id: string;
  fromId: string;
  fromName: string;
  toId: string;
  toName: string;
  subject: string;
  content: string;
  planId?: string;
  planTitle?: string;
  date: string;
  isRead: boolean;
  type: 'inquiry' | 'support' | 'notification';
}

const VendorApp: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState<'dashboard' | 'plans' | 'upload' | 'sales' | 'messages' | 'payments' | 'profile'>('dashboard');
  const [plans, setPlans] = useState<Plan[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setAuthModalOpen(true);
    }
  }, [isLoading, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Load demo data
      setPlans([
        {
          id: '1',
          title: 'Villa Moderne Dakar 250m²',
          description: 'Plan complet villa contemporaine avec 4 chambres, double salon, cuisine moderne. Adaptée au climat tropical sénégalais.',
          category: 'Résidentiel',
          surface: 250,
          price: 280000,
          vendorId: user.id,
          vendorName: user.full_name,
          images: ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600'],
          files: [
            { type: 'PDF', url: '/plans/villa-moderne-250m2.pdf', size: '2.4 MB' },
            { type: 'DWG', url: '/plans/villa-moderne-250m2.dwg', size: '1.8 MB' }
          ],
          createdAt: '2024-01-15',
          updatedAt: '2024-01-20',
          status: 'approved',
          views: 342,
          downloads: 28,
          sales: 28,
          rating: 4.9,
          revenue: 627200
        },
        {
          id: '2',
          title: 'Villa Traditionnelle 180m²',
          description: 'Architecture traditionnelle sénégalaise modernisée avec cour intérieure et espaces de vie ouverts.',
          category: 'Résidentiel',
          surface: 180,
          price: 220000,
          vendorId: user.id,
          vendorName: user.full_name,
          images: ['https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=600'],
          files: [
            { type: 'PDF', url: '/plans/villa-traditionnelle-180m2.pdf', size: '1.9 MB' }
          ],
          createdAt: '2024-01-10',
          updatedAt: '2024-01-12',
          status: 'approved',
          views: 256,
          downloads: 19,
          sales: 19,
          rating: 4.7,
          revenue: 334400
        }
      ]);

      setSales([
        {
          id: '1',
          planId: '1',
          planTitle: 'Villa Moderne Dakar 250m²',
          buyerName: 'Fatou Sall',
          amount: 280000,
          commission: 56000,
          vendorAmount: 224000,
          date: '2024-01-20',
          status: 'completed'
        },
        {
          id: '2',
          planId: '2',
          planTitle: 'Villa Traditionnelle 180m²',
          buyerName: 'Ousmane Ba',
          amount: 220000,
          commission: 44000,
          vendorAmount: 176000,
          date: '2024-01-18',
          status: 'completed'
        }
      ]);

      setMessages([
        {
          id: '1',
          fromId: 'buyer1',
          fromName: 'Ibrahima Ndiaye',
          toId: user.id,
          toName: user.full_name,
          subject: 'Question sur Villa Moderne 250m²',
          content: 'Bonjour, je suis intéressé par votre plan de villa moderne. Pouvez-vous me dire si il est adaptable pour un terrain en pente ?',
          planId: '1',
          planTitle: 'Villa Moderne Dakar 250m²',
          date: '2024-01-21',
          isRead: false,
          type: 'inquiry'
        }
      ]);
    }
  }, [isAuthenticated, user]);

  const addPlan = (newPlan: Omit<Plan, 'id' | 'vendorId' | 'vendorName' | 'createdAt' | 'updatedAt' | 'views' | 'downloads' | 'sales' | 'rating' | 'revenue'>) => {
    if (!user) return;
    
    const plan: Plan = {
      ...newPlan,
      id: Date.now().toString(),
      vendorId: user.id,
      vendorName: user.full_name,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      views: 0,
      downloads: 0,
      sales: 0,
      rating: 0,
      revenue: 0
    };
    setPlans([...plans, plan]);
  };

  const updatePlan = (planId: string, updates: Partial<Plan>) => {
    setPlans(plans.map(plan => 
      plan.id === planId 
        ? { ...plan, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
        : plan
    ));
  };

  const deletePlan = (planId: string) => {
    setPlans(plans.filter(plan => plan.id !== planId));
  };

  const markMessageAsRead = (messageId: string) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, isRead: true } : msg
    ));
  };

  const handleLogout = () => {
    // Redirect to public homepage after logout
    window.location.href = '/';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre espace vendeur...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Accès restreint</h1>
          <p className="text-gray-600 mb-6">Vous devez être connecté pour accéder à l'espace vendeur.</p>
          <button
            onClick={() => setAuthModalOpen(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Se connecter
          </button>
        </div>
        
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialMode="login"
        />
      </div>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'plans':
        return <VendorPlans plans={plans} onUpdate={updatePlan} onDelete={deletePlan} />;
      case 'upload':
        return <VendorPlanUpload onAdd={addPlan} onViewChange={setCurrentView} />;
      case 'sales':
        return <VendorSales sales={sales} plans={plans} />;
      case 'messages':
        return <VendorMessages messages={messages} onMarkAsRead={markMessageAsRead} />;
      case 'payments':
        return <VendorPayments user={user} sales={sales} />;
      case 'profile':
        return <VendorProfile user={user} onUpdate={() => {}} />;
      default:
        return <VendorDashboard user={user} plans={plans} sales={sales} messages={messages} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <VendorHeader 
        user={user}
        currentView={currentView}
        setCurrentView={setCurrentView}
        unreadMessages={messages.filter(m => !m.isRead).length}
        onLogout={handleLogout}
      />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
    </div>
  );
};

export default VendorApp;