import React, { useState } from 'react';
import { Eye, CreditCard as Edit, Trash2, Plus, Search, Filter, MoreVertical, TrendingUp, Download } from 'lucide-react';

interface VendorPlansProps {
  plans: any[];
  onUpdate: (planId: string, updates: any) => void;
  onDelete: (planId: string) => void;
}

const VendorPlans: React.FC<VendorPlansProps> = ({ plans, onUpdate, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [planToDelete, setPlanToDelete] = useState<string | null>(null);

  const filteredPlans = plans.filter(plan => {
    const matchesSearch = plan.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || plan.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const badges = {
      approved: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      rejected: 'bg-red-100 text-red-800',
      draft: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      approved: 'Approuvé',
      pending: 'En attente',
      rejected: 'Rejeté',
      draft: 'Brouillon'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const handleDelete = (planId: string) => {
    setPlanToDelete(planId);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (planToDelete) {
      onDelete(planToDelete);
      setShowDeleteModal(false);
      setPlanToDelete(null);
    }
  };

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes plans</h1>
            <p className="text-gray-600">Gérez votre catalogue de plans d'architecture</p>
          </div>
          <button className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus size={20} />
            <span>Nouveau plan</span>
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un plan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="approved">Approuvés</option>
              <option value="pending">En attente</option>
              <option value="draft">Brouillons</option>
              <option value="rejected">Rejetés</option>
            </select>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlans.map((plan) => (
            <div key={plan.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="relative">
                <img 
                  src={plan.images[0]} 
                  alt={plan.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-3 left-3">
                  {getStatusBadge(plan.status)}
                </div>
                <div className="absolute top-3 right-3">
                  <div className="relative">
                    <button className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{plan.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{plan.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{plan.surface}m²</span>
                  <span>{plan.category}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-blue-600">
                    {plan.price.toLocaleString()} FCFA
                  </div>
                  <div className="text-right text-sm">
                    <div className="text-gray-900 font-medium">{plan.sales} ventes</div>
                    <div className="text-gray-500">{plan.views} vues</div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="flex items-center justify-center mb-1">
                      <Eye size={14} className="text-gray-600" />
                    </div>
                    <div className="text-xs text-gray-600">Vues</div>
                    <div className="font-semibold text-gray-900">{plan.views}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="flex items-center justify-center mb-1">
                      <Download size={14} className="text-gray-600" />
                    </div>
                    <div className="text-xs text-gray-600">Téléch.</div>
                    <div className="font-semibold text-gray-900">{plan.downloads}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp size={14} className="text-gray-600" />
                    </div>
                    <div className="text-xs text-gray-600">Revenus</div>
                    <div className="font-semibold text-green-600">{plan.revenue.toLocaleString()}</div>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedPlan(plan)}
                    className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
                  >
                    <Eye size={14} />
                    <span>Voir</span>
                  </button>
                  <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
                    <Edit size={14} />
                  </button>
                  <button 
                    onClick={() => handleDelete(plan.id)}
                    className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPlans.length === 0 && (
          <div className="text-center py-16">
            <FileText className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Aucun plan trouvé
            </h3>
            <p className="text-gray-600 mb-8">
              {searchTerm || statusFilter !== 'all' 
                ? 'Essayez de modifier vos critères de recherche.'
                : 'Commencez par ajouter votre premier plan d\'architecture.'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Ajouter mon premier plan
              </button>
            )}
          </div>
        )}

        {/* Plan Detail Modal */}
        {selectedPlan && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedPlan.title}</h3>
                    {getStatusBadge(selectedPlan.status)}
                  </div>
                  <button 
                    onClick={() => setSelectedPlan(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <img 
                  src={selectedPlan.images[0]} 
                  alt={selectedPlan.title}
                  className="w-full h-80 object-cover rounded-lg mb-6"
                />
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Informations</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Surface:</span>
                        <span className="font-medium">{selectedPlan.surface}m²</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Catégorie:</span>
                        <span className="font-medium">{selectedPlan.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix:</span>
                        <span className="font-medium">{selectedPlan.price.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Créé le:</span>
                        <span className="font-medium">{selectedPlan.createdAt}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Modifié le:</span>
                        <span className="font-medium">{selectedPlan.updatedAt}</span>
                      </div>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-3 mt-6">Description</h4>
                    <p className="text-gray-600 text-sm">{selectedPlan.description}</p>
                    
                    <h4 className="font-semibold text-gray-900 mb-3 mt-6">Fichiers</h4>
                    <div className="space-y-2">
                      {selectedPlan.files.map((file: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <span className="font-medium text-gray-900">{file.type}</span>
                            <span className="text-sm text-gray-500 ml-2">({file.size})</span>
                          </div>
                          <button className="text-blue-600 hover:text-blue-700 text-sm">
                            Télécharger
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Statistiques</h4>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-blue-50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600">{selectedPlan.views}</div>
                        <div className="text-sm text-blue-800">Vues</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-600">{selectedPlan.sales}</div>
                        <div className="text-sm text-green-800">Ventes</div>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-purple-600">{selectedPlan.downloads}</div>
                        <div className="text-sm text-purple-800">Téléchargements</div>
                      </div>
                      <div className="bg-orange-50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {selectedPlan.revenue.toLocaleString()}
                        </div>
                        <div className="text-sm text-orange-800">Revenus FCFA</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                        Modifier le plan
                      </button>
                      <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                        Dupliquer
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedPlan(null);
                          handleDelete(selectedPlan.id);
                        }}
                        className="w-full bg-red-100 text-red-700 py-3 rounded-lg hover:bg-red-200 transition-colors font-medium"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Confirmer la suppression
              </h3>
              <p className="text-gray-600 mb-6">
                Êtes-vous sûr de vouloir supprimer ce plan ? Cette action est irréversible.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorPlans;