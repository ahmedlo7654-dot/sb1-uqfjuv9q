import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

interface VendorLoginProps {
  onLogin: (user: any) => void;
}

const VendorLogin: React.FC<VendorLoginProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: 'mamadou.diallo@architect.sn',
    password: 'demo123'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation de connexion
    setTimeout(() => {
      const demoUser = {
        id: '1',
        name: 'Architecte Mamadou Diallo',
        email: formData.email,
        phone: '+221 77 123 45 67',
        address: 'Dakar, Sénégal',
        bio: 'Architecte DPLG avec 15 ans d\'expérience dans la conception de villas résidentielles au Sénégal.',
        avatar: 'https://images.pexels.com/photos/3862370/pexels-photo-3862370.jpeg?auto=compress&cs=tinysrgb&w=150',
        joinedAt: '2023-01-15',
        stripeAccountId: 'acct_1234567890',
        isStripeConnected: true,
        totalSales: 127,
        totalRevenue: 2850000,
        pendingPayments: 450000,
        planCount: 24,
        rating: 4.8,
        reviewCount: 89
      };
      
      onLogin(demoUser);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            ArchiMarket
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Espace Vendeur
          </h2>
          <p className="text-gray-600">
            Connectez-vous pour gérer vos plans d'architecture
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Votre mot de passe"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-600">Se souvenir de moi</span>
              </label>
              <button
                type="button"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Connexion...</span>
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  <span>Se connecter</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Compte de démonstration</h4>
            <div className="text-sm text-blue-800 space-y-1">
              <p><strong>Email:</strong> mamadou.diallo@architect.sn</p>
              <p><strong>Mot de passe:</strong> demo123</p>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Pas encore de compte ?{' '}
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Créer un compte vendeur
              </button>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">Fonctionnalités de l'espace vendeur :</p>
          <div className="flex justify-center space-x-6 text-xs text-gray-600">
            <span>• Gestion des plans</span>
            <span>• Suivi des ventes</span>
            <span>• Paiements Stripe</span>
            <span>• Messagerie client</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorLogin;