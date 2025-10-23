import React, { useState } from 'react';
import { ShoppingCart, Search, Filter, Star, Download, Eye } from 'lucide-react';

const Shop: React.FC = () => {
  const [cart, setCart] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('price-asc');

  const products = [
    {
      id: 1,
      title: 'Villa Moderne 200m²',
      price: 299,
      originalPrice: 399,
      category: 'Résidentiel',
      rating: 4.9,
      reviews: 47,
      surface: '200m²',
      rooms: '5 pièces',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Plans PDF + DWG', 'Calculs béton armé', 'Notice technique', 'Support inclus'],
      bestseller: true
    },
    {
      id: 2,
      title: 'Maison Passive 150m²',
      price: 249,
      category: 'Écologique',
      rating: 4.8,
      reviews: 32,
      surface: '150m²',
      rooms: '4 pièces',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Conception bioclimatique', 'Plans détaillés', 'Étude thermique', 'Certifications'],
      eco: true
    },
    {
      id: 3,
      title: 'Extension 60m²',
      price: 149,
      category: 'Extension',
      rating: 4.7,
      reviews: 28,
      surface: '60m²',
      rooms: '2 pièces',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Intégration existant', 'Verrière incluse', 'Plans détaillés', 'Démarches admin']
    },
    {
      id: 4,
      title: 'Immeuble R+3',
      price: 899,
      category: 'Collectif',
      rating: 4.9,
      reviews: 15,
      surface: '1200m²',
      rooms: '12 logements',
      image: 'https://images.pexels.com/photos/2501965/pexels-photo-2501965.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Structure béton', 'Parking souterrain', 'Plans complets', 'Note de calcul']
    },
    {
      id: 5,
      title: 'Local Commercial 120m²',
      price: 399,
      category: 'Commercial',
      rating: 4.6,
      reviews: 22,
      surface: '120m²',
      rooms: 'Commerce + bureau',
      image: 'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Vitrine panoramique', 'Mezzanine', 'Accessibilité PMR', 'Plans techniques']
    },
    {
      id: 6,
      title: 'Maison Plain-pied 130m²',
      price: 219,
      category: 'Résidentiel',
      rating: 4.8,
      reviews: 41,
      surface: '130m²',
      rooms: '4 pièces',
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Accessibilité PMR', 'Jardin d\'hiver', 'Plans détaillés', 'Notice technique']
    }
  ];

  const addToCart = (productId: number) => {
    if (!cart.includes(productId)) {
      setCart([...cart, productId]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(id => id !== productId));
  };

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const cartTotal = cart.reduce((total, productId) => {
    const product = products.find(p => p.id === productId);
    return total + (product ? product.price : 0);
  }, 0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Boutique de Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Achetez et téléchargez immédiatement vos plans d'architecture. 
            Tous les formats inclus (PDF, DWG) avec calculs de structure.
          </p>
        </div>

        {/* Search and Filter Bar */}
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
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Meilleures notes</option>
          </select>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <div key={product.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow group">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-48 object-cover rounded-t-2xl"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      {product.bestseller && (
                        <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Bestseller
                        </span>
                      )}
                      {product.eco && (
                        <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Écologique
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
                        <Eye className="text-gray-700" size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="text-yellow-400 fill-current" size={14} />
                        <span className="text-sm text-gray-600">{product.rating}</span>
                        <span className="text-sm text-gray-400">({product.reviews})</span>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2">{product.title}</h3>
                    
                    <div className="flex justify-between text-sm text-gray-600 mb-3">
                      <span>{product.surface}</span>
                      <span>{product.rooms}</span>
                    </div>
                    
                    <ul className="text-xs text-gray-500 space-y-1 mb-4">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-1 h-1 bg-blue-600 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-blue-600">{product.price}€</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">{product.originalPrice}€</span>
                        )}
                      </div>
                      
                      {cart.includes(product.id) ? (
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                        >
                          Retirer
                        </button>
                      ) : (
                        <button
                          onClick={() => addToCart(product.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-1"
                        >
                          <ShoppingCart size={14} />
                          Ajouter
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shopping Cart Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ShoppingCart size={20} />
                Panier ({cart.length})
              </h3>
              
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Votre panier est vide</p>
              ) : (
                <>
                  <div className="space-y-3 mb-6">
                    {cart.map((productId) => {
                      const product = products.find(p => p.id === productId);
                      if (!product) return null;
                      
                      return (
                        <div key={productId} className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <div className="flex-1">
                            <div className="font-medium text-sm text-gray-900 truncate">{product.title}</div>
                            <div className="text-blue-600 font-semibold">{product.price}€</div>
                          </div>
                          <button
                            onClick={() => removeFromCart(productId)}
                            className="text-gray-400 hover:text-gray-600 ml-2"
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-semibold text-gray-900">Total:</span>
                      <span className="text-2xl font-bold text-blue-600">{cartTotal}€</span>
                    </div>
                    
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      Procéder au paiement
                    </button>
                    
                    <div className="text-xs text-gray-500 text-center mt-3">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Download size={12} />
                        Téléchargement immédiat
                      </div>
                      <p>Paiement sécurisé par Stripe</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;