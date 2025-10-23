import React from 'react';
import { Search, Filter, Star, Download, ShoppingCart, Eye, FileText, User } from 'lucide-react';

interface Plan {
  id: string;
  title: string;
  description: string;
  category: string;
  surface: number;
  price: number;
  vendorName: string;
  images: string[];
  files: { type: string; url: string }[];
  sales: number;
  rating: number;
}

interface PlanGridProps {
  plans: Plan[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  cart: string[];
  addToCart: (planId: string) => void;
  removeFromCart: (planId: string) => void;
}

const PlanGrid: React.FC<PlanGridProps> = ({
  plans,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  cart,
  addToCart,
  removeFromCart
}) => {
  const categories = ['all', 'Résidentiel', 'Commercial', 'Industriel', 'Infrastructure'];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Catalogue de Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre collection de plans d'architecture et de béton armé 
            créés par des professionnels sénégalais.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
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
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'Toutes catégories' : category}
              </option>
            ))}
          </select>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative overflow-hidden">
                <img 
                  src={plan.images[0]} 
                  alt={plan.title}
                  className="w-full h-48 object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white/90 p-3 rounded-full hover:bg-white transition-colors">
                    <Eye className="text-gray-900" size={20} />
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {plan.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 text-gray-900 px-2 py-1 rounded-full text-sm font-medium">
                    {plan.surface}m²
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.title}</h3>
                <p className="text-gray-600 mb-3 text-sm leading-relaxed">{plan.description}</p>
                
                <div className="flex items-center space-x-2 mb-3">
                  <User size={14} className="text-gray-400" />
                  <span className="text-sm text-gray-600">{plan.vendorName}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Star className="text-yellow-400 fill-current" size={16} />
                      <span className="text-sm text-gray-600 ml-1">{plan.rating}</span>
                    </div>
                    <span className="text-sm text-gray-400">•</span>
                    <span className="text-sm text-gray-600">{plan.sales} ventes</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">{plan.price.toLocaleString()} FCFA</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-4">
                  {plan.files.map((file, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                      {file.type}
                    </span>
                  ))}
                </div>
                
                {cart.includes(plan.id) ? (
                  <button
                    onClick={() => removeFromCart(plan.id)}
                    className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    Retirer du panier
                  </button>
                ) : (
                  <button
                    onClick={() => addToCart(plan.id)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart size={16} />
                    <span>Ajouter au panier</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {plans.length === 0 && (
          <div className="text-center py-16">
            <FileText className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Aucun plan trouvé
            </h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlanGrid;