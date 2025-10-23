import React from 'react';
import { TrendingUp, DollarSign, FileText, Eye, MessageSquare, Users, Calendar, Star, ArrowUp, ArrowDown } from 'lucide-react';

interface VendorDashboardProps {
  user: any;
  plans: any[];
  sales: any[];
  messages: any[];
}

const VendorDashboard: React.FC<VendorDashboardProps> = ({ user, plans, sales, messages }) => {
  const approvedPlans = plans.filter(p => p.status === 'approved');
  const pendingPlans = plans.filter(p => p.status === 'pending');
  const totalViews = plans.reduce((sum, plan) => sum + plan.views, 0);
  const unreadMessages = messages.filter(m => !m.isRead).length;
  const recentSales = sales.slice(0, 5);
  const thisMonthSales = sales.filter(s => s.date.startsWith('2024-01')).length;
  const thisMonthRevenue = sales
    .filter(s => s.date.startsWith('2024-01'))
    .reduce((sum, s) => sum + s.vendorAmount, 0);

  const stats = [
    {
      title: 'Revenus totaux',
      value: `${user.totalRevenue.toLocaleString()} FCFA`,
      change: '+12%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Ventes ce mois',
      value: thisMonthSales.toString(),
      change: '+8%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'blue'
    },
    {
      title: 'Plans en ligne',
      value: approvedPlans.length.toString(),
      change: `${pendingPlans.length} en attente`,
      changeType: 'neutral',
      icon: FileText,
      color: 'purple'
    },
    {
      title: 'Vues totales',
      value: totalViews.toLocaleString(),
      change: '+15%',
      changeType: 'positive',
      icon: Eye,
      color: 'orange'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: 'bg-green-100 text-green-600',
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bonjour, {user.name.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-600">
            Voici un aperçu de vos performances sur ArchiMarket
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${getColorClasses(stat.color)}`}>
                    <Icon size={24} />
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 
                    stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {stat.changeType === 'positive' && <ArrowUp size={16} className="mr-1" />}
                    {stat.changeType === 'negative' && <ArrowDown size={16} className="mr-1" />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.title}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Évolution des revenus</h3>
              <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
                <option>30 derniers jours</option>
                <option>3 derniers mois</option>
                <option>Cette année</option>
              </select>
            </div>
            <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="mx-auto text-blue-600 mb-2" size={48} />
                <p className="text-gray-600">Graphique des revenus</p>
                <p className="text-sm text-gray-500">Intégration Chart.js recommandée</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            {/* Messages */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
                <MessageSquare className="text-blue-600" size={20} />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Non lus</span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                    {unreadMessages}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total</span>
                  <span className="text-gray-900 font-medium">{messages.length}</span>
                </div>
              </div>
            </div>

            {/* Performance */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Performance</h3>
                <Star className="text-yellow-500" size={20} />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Note moyenne</span>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="font-medium">{user.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Avis clients</span>
                  <span className="text-gray-900 font-medium">{user.reviewCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Taux de conversion</span>
                  <span className="text-green-600 font-medium">8.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 grid lg:grid-cols-2 gap-8">
          {/* Recent Sales */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Ventes récentes</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Voir tout
              </button>
            </div>
            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{sale.planTitle}</div>
                    <div className="text-xs text-gray-500">{sale.buyerName} • {sale.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">
                      +{sale.vendorAmount.toLocaleString()} FCFA
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      sale.status === 'completed' ? 'bg-green-100 text-green-800' :
                      sale.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {sale.status === 'completed' ? 'Terminé' :
                       sale.status === 'processing' ? 'En cours' : 'En attente'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Plans */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Plans les plus populaires</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Voir tout
              </button>
            </div>
            <div className="space-y-4">
              {approvedPlans
                .sort((a, b) => b.views - a.views)
                .slice(0, 5)
                .map((plan) => (
                  <div key={plan.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <img 
                      src={plan.images[0]} 
                      alt={plan.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">{plan.title}</div>
                      <div className="text-xs text-gray-500">
                        {plan.views} vues • {plan.sales} ventes
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-blue-600 text-sm">
                        {plan.price.toLocaleString()} FCFA
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;