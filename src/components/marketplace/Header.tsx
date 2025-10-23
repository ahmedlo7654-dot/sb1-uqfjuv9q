import React from 'react';
import { User, ShoppingCart, Upload, Search, BarChart3, Settings, Home, MessageSquare } from 'lucide-react';

interface HeaderProps {
  user: any;
  currentView: string;
  setCurrentView: (view: string) => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ user, currentView, setCurrentView, cartCount }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">
              ArchiMarket
            </div>
            <span className="ml-2 text-sm text-gray-500">Sénégal</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => setCurrentView('marketplace')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                currentView === 'marketplace'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <Home size={16} />
              <span>Marketplace</span>
            </button>

            {user?.type === 'vendor' && (
              <>
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                    currentView === 'dashboard'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  <BarChart3 size={16} />
                  <span>Tableau de bord</span>
                </button>

                <button
                  onClick={() => setCurrentView('upload')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                    currentView === 'upload'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  <Upload size={16} />
                  <span>Ajouter un plan</span>
                </button>
              </>
            )}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <button
              onClick={() => setCurrentView('payment')}
              className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Messages */}
            <button className="p-2 text-gray-700 hover:text-blue-600 transition-colors">
              <MessageSquare size={20} />
            </button>

            {/* Profile */}
            <button
              onClick={() => setCurrentView('profile')}
              className="flex items-center space-x-2 p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <User size={20} />
              <span className="hidden md:block">{user?.name}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;