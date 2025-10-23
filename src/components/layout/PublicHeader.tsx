import React, { useState } from 'react';
import { Menu, X, Home, Briefcase, Mail, Download, FileText, User, LogIn } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import AuthModal from '../auth/AuthModal';

interface PublicHeaderProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
}

const PublicHeader: React.FC<PublicHeaderProps> = ({ currentSection, setCurrentSection }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  const navItems = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail },
    { id: 'downloads', label: 'Téléchargements', icon: Download },
  ];

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      setCurrentSection('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentSection(sectionId);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsMenuOpen(false);
  };

  const handleAuthAction = (mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleVendorAccess = () => {
    if (isAuthenticated) {
      // Redirect to vendor dashboard
      window.location.href = '/vendor';
    } else {
      handleAuthAction('login');
    }
  };

  return (
    <>
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-gray-900">
                Archi<span className="text-green-600">Plans</span>
                <span className="text-yellow-500 text-sm ml-1">Sénégal</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                      currentSection === item.id
                        ? 'text-green-600 bg-green-50'
                        : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Auth Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User size={16} className="text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{user?.full_name}</span>
                  </div>
                  <button
                    onClick={handleVendorAccess}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    Espace Vendeur
                  </button>
                  <button
                    onClick={logout}
                    className="text-gray-600 hover:text-gray-800 text-sm"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => handleAuthAction('login')}
                    className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg transition-colors flex items-center space-x-1"
                  >
                    <LogIn size={16} />
                    <span>Connexion</span>
                  </button>
                  <button
                    onClick={() => handleAuthAction('signup')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1"
                  >
                    <User size={16} />
                    <span>Devenir Vendeur</span>
                  </button>
                </>
              )}
              
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'order' }))}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1"
              >
                <FileText size={16} />
                <span>Devis IA</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-100">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center space-x-2 w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        currentSection === item.id
                          ? 'text-green-600 bg-green-50'
                          : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                
                <div className="border-t pt-3 mt-3 space-y-1">
                  {isAuthenticated ? (
                    <>
                      <div className="px-3 py-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <User size={16} className="text-blue-600" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">{user?.full_name}</span>
                        </div>
                      </div>
                      <button
                        onClick={handleVendorAccess}
                        className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                      >
                        <User size={16} />
                        <span>Espace Vendeur</span>
                      </button>
                      <button
                        onClick={logout}
                        className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <span>Déconnexion</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          handleAuthAction('login');
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <LogIn size={16} />
                        <span>Connexion</span>
                      </button>
                      <button
                        onClick={() => {
                          handleAuthAction('signup');
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
                      >
                        <User size={16} />
                        <span>Devenir Vendeur</span>
                      </button>
                    </>
                  )}
                  
                  <button
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('navigate', { detail: 'order' }));
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
                  >
                    <FileText size={16} />
                    <span>Devis IA</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
      />
    </>
  );
};

export default PublicHeader;