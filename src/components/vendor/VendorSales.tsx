import React, { useState } from 'react';
import { TrendingUp, DollarSign, Calendar, User, FileText, Download, Filter, Search } from 'lucide-react';

interface VendorSalesProps {
  sales: any[];
  plans: any[];
}

const VendorSales: React.FC<VendorSalesProps> = ({ sales, plans }) => {
  const [dateFilter, setDateFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = sales.filter(sale => {
    const matchesSearch = sale.planTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sale.buyerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sale.status === statusFilter;
    const matchesDate = dateFilter === 'all' || 
                       (dateFilter === 'this-month' && sale.date.startsWith('2024-01')) ||
                       (dateFilter === 'last-month' && sale.date.startsWith('2023-12'));
    return matchesSearch && matchesStatus && matchesDate;
  });

  const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.vendorAmount, 0);
  const totalCommission = filteredSales.reduce((sum, sale) => sum + sale.commission, 0);
  const averageSale = filteredSales.length > 0 ? totalRevenue / filteredSales.length : 0;

  const getStatusBadge = (status: string) => {
    const badges = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      completed: 'Terminé',
      processing: 'En cours',
      pending: 'En attente'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Historique des ventes</h1>
          <p className="text-gray-600">Suivez vos performances et revenus</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {totalRevenue.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">Revenus (période sélectionnée)</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {filteredSales.length}
            </div>
            <div className="text-sm text-gray-600">Ventes totales</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FileText className="text-purple-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {averageSale.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">Vente moyenne</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Download className="text-orange-600" size={24} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {totalCommission.toLocaleString()} FCFA
            </div>
            <div className="text-sm text-gray-600">Commission plateforme</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher par plan ou acheteur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Toutes les périodes</option>
              <option value="this-month">Ce mois</option>
              <option value="last-month">Mois dernier</option>
              <option value="this-year">Cette année</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="completed">Terminé</option>
              <option value="processing">En cours</option>
              <option value="pending">En attente</option>
            </select>
          </div>
        </div>

        {/* Sales Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Détail des ventes ({filteredSales.length})
            </h3>
          </div>

          {filteredSales.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Plan vendu
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acheteur
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Prix de vente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Commission
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Votre part
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredSales.map((sale) => {
                    const plan = plans.find(p => p.id === sale.planId);
                    return (
                      <tr key={sale.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {plan && (
                              <img 
                                src={plan.images[0]} 
                                alt={sale.planTitle}
                                className="h-12 w-12 rounded-lg object-cover mr-4"
                              />
                            )}
                            <div>
                              <div className="text-sm font-medium text-gray-900">{sale.planTitle}</div>
                              <div className="text-sm text-gray-500">ID: {sale.planId}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <User className="text-gray-400 mr-2" size={16} />
                            <span className="text-sm text-gray-900">{sale.buyerName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Calendar className="text-gray-400 mr-2" size={16} />
                            <span className="text-sm text-gray-900">{sale.date}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {sale.amount.toLocaleString()} FCFA
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                          -{sale.commission.toLocaleString()} FCFA
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                          +{sale.vendorAmount.toLocaleString()} FCFA
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(sale.status)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <TrendingUp className="mx-auto text-gray-400 mb-4" size={64} />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Aucune vente trouvée
              </h3>
              <p className="text-gray-600">
                {searchTerm || dateFilter !== 'all' || statusFilter !== 'all'
                  ? 'Essayez de modifier vos critères de recherche.'
                  : 'Vos ventes apparaîtront ici une fois que vos plans seront achetés.'
                }
              </p>
            </div>
          )}
        </div>

        {/* Revenue Breakdown */}
        {filteredSales.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Répartition des revenus</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {((totalRevenue / (totalRevenue + totalCommission)) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-green-800 font-medium">Votre part</div>
                <div className="text-2xl font-semibold text-green-700 mt-2">
                  {totalRevenue.toLocaleString()} FCFA
                </div>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {((totalCommission / (totalRevenue + totalCommission)) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-blue-800 font-medium">Commission plateforme</div>
                <div className="text-2xl font-semibold text-blue-700 mt-2">
                  {totalCommission.toLocaleString()} FCFA
                </div>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-gray-600 mb-2">100%</div>
                <div className="text-sm text-gray-800 font-medium">Total des ventes</div>
                <div className="text-2xl font-semibold text-gray-700 mt-2">
                  {(totalRevenue + totalCommission).toLocaleString()} FCFA
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorSales;