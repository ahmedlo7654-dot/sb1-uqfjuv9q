import React, { useState } from 'react';
import { CreditCard, DollarSign, Calendar, TrendingUp, AlertCircle, CheckCircle, Clock, ExternalLink } from 'lucide-react';

interface VendorPaymentsProps {
  user: any;
  sales: any[];
}

const VendorPayments: React.FC<VendorPaymentsProps> = ({ user, sales }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');

  const completedSales = sales.filter(s => s.status === 'completed');
  const processingSales = sales.filter(s => s.status === 'processing');
  const pendingSales = sales.filter(s => s.status === 'pending');

  const totalEarnings = completedSales.reduce((sum, sale) => sum + sale.vendorAmount, 0);
  const processingAmount = processingSales.reduce((sum, sale) => sum + sale.vendorAmount, 0);
  const pendingAmount = pendingSales.reduce((sum, sale) => sum + sale.vendorAmount, 0);

  const paymentHistory = [
    {
      id: '1',
      date: '2024-01-20',
      amount: 448000,
      status: 'completed',
      method: 'Virement bancaire',
      reference: 'PAY-2024-001'
    },
    {
      id: '2',
      date: '2024-01-15',
      amount: 352000,
      status: 'completed',
      method: 'Virement bancaire',
      reference: 'PAY-2024-002'
    },
    {
      id: '3',
      date: '2024-01-10',
      amount: 224000,
      status: 'processing',
      method: 'Virement bancaire',
      reference: 'PAY-2024-003'
    }
  ];

  const getStatusBadge = (status: string) => {
    const badges = {
      completed: { bg: 'bg-green-100', text: 'text-green-800', label: 'Effectué' },
      processing: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'En cours' },
      pending: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'En attente' }
    };
    const badge = badges[status as keyof typeof badges];
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-600" size={16} />;
      case 'processing':
        return <Clock className="text-yellow-600" size={16} />;
      default:
        return <AlertCircle className="text-gray-600" size={16} />;
    }
  };

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Paiements</h1>
          <p className="text-gray-600">Gérez vos revenus et historique des paiements</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
              </div>
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {totalEarnings.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">Revenus reçus</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {processingAmount.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">En cours de traitement</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <AlertCircle className="text-blue-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {pendingAmount.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">En attente</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <CreditCard className="text-purple-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {completedSales.length}
            </div>
            <div className="text-sm text-gray-600">Paiements effectués</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Settings */}
          <div className="lg:col-span-1 space-y-6">
            {/* Stripe Account */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Compte Stripe</h3>
              
              {user.isStripeConnected ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="text-green-600" size={20} />
                      <div>
                        <p className="font-medium text-green-900">Compte connecté</p>
                        <p className="text-sm text-green-700">Paiements activés</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">ID Compte:</span>
                      <span className="font-mono text-gray-900">{user.stripeAccountId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Commission:</span>
                      <span className="font-medium text-gray-900">20%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Votre part:</span>
                      <span className="font-medium text-green-600">80%</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                    <ExternalLink size={16} />
                    <span>Gérer sur Stripe</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="text-yellow-600" size={20} />
                      <div>
                        <p className="font-medium text-yellow-900">Compte non connecté</p>
                        <p className="text-sm text-yellow-700">Connectez Stripe pour recevoir des paiements</p>
                      </div>
                    </div>
                  </div>
                  
                  <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Connecter Stripe
                  </button>
                </div>
              )}
            </div>

            {/* Payment Schedule */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendrier des paiements</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-900">Prochain paiement</p>
                    <p className="text-sm text-blue-700">25 janvier 2024</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-blue-600">224,000 FCFA</p>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 space-y-2">
                  <p>• Paiements automatiques chaque 15 du mois</p>
                  <p>• Délai de traitement : 2-3 jours ouvrés</p>
                  <p>• Minimum de paiement : 50,000 FCFA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Historique des paiements</h3>
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="text-sm border border-gray-300 rounded-lg px-3 py-1"
                  >
                    <option value="this-month">Ce mois</option>
                    <option value="last-month">Mois dernier</option>
                    <option value="this-year">Cette année</option>
                    <option value="all">Tout l'historique</option>
                  </select>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          {getStatusIcon(payment.status)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-3">
                            <p className="font-medium text-gray-900">
                              {payment.amount.toLocaleString()} FCFA
                            </p>
                            {getStatusBadge(payment.status)}
                          </div>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Calendar size={14} />
                              <span>{payment.date}</span>
                            </div>
                            <span>•</span>
                            <span>{payment.method}</span>
                            <span>•</span>
                            <span className="font-mono">{payment.reference}</span>
                          </div>
                        </div>
                      </div>
                      
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Détails
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {paymentHistory.length === 0 && (
                <div className="p-12 text-center">
                  <CreditCard className="mx-auto text-gray-400 mb-4" size={64} />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Aucun paiement
                  </h3>
                  <p className="text-gray-600">
                    Vos paiements apparaîtront ici une fois que vous aurez des ventes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Évolution des revenus</h3>
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
              <option>6 derniers mois</option>
              <option>Cette année</option>
              <option>Année dernière</option>
            </select>
          </div>
          
          <div className="h-64 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="mx-auto text-green-600 mb-2" size={48} />
              <p className="text-gray-600">Graphique des revenus mensuels</p>
              <p className="text-sm text-gray-500">Intégration Chart.js recommandée</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorPayments;