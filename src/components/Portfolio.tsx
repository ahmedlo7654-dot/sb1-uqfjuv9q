import React, { useState } from 'react';
import { Download, Eye, FileText, Home, Ruler, CreditCard } from 'lucide-react';

interface PortfolioProps {
  onPurchase: (planId: number) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onPurchase }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const villas = [
    {
      id: 1,
      title: 'Villa Moderne Dakar',
      surface: '180m²',
      price: '180,000',
      description: 'Villa contemporaine avec 3 chambres, salon spacieux, cuisine moderne et terrasse. Adaptée au climat tropical sénégalais avec ventilation naturelle optimisée.',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Plans PDF + DWG', 'Façades détaillées', 'Coupes techniques', 'Plan de fondation', 'Notice descriptive'],
      rooms: '3 chambres, 2 SDB, salon, cuisine'
    },
    {
      id: 2,
      title: 'Villa Familiale Thiès',
      surface: '220m²',
      price: '220,000',
      description: 'Grande villa familiale avec 4 chambres, double salon et jardin intérieur. Conception bioclimatique pour le confort thermique au Sénégal.',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Plans complets PDF/DWG', 'Étude bioclimatique', 'Aménagement jardin', 'Détails constructifs', 'Cahier des charges'],
      rooms: '4 chambres, 3 SDB, double salon, cuisine'
    },
    {
      id: 3,
      title: 'Villa Économique Rufisque',
      surface: '150m²',
      price: '150,000',
      description: 'Villa compacte et fonctionnelle, idéale pour jeunes couples. Optimisée pour un budget maîtrisé tout en conservant le confort tropical.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Plans architecturaux PDF', 'Plans techniques DWG', 'Métré estimatif', 'Guide construction', 'Support technique'],
      rooms: '2 chambres, 1 SDB, salon, cuisine'
    },
    {
      id: 4,
      title: 'Villa Prestige Almadies',
      surface: '350m²',
      price: '300,000',
      description: 'Villa haut de gamme avec piscine, 5 chambres et espaces de réception. Architecture moderne adaptée au standing des Almadies.',
      image: 'https://images.pexels.com/photos/2501965/pexels-photo-2501965.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Dossier complet PDF/DWG', 'Plans piscine inclus', 'Aménagements extérieurs', 'Étude structure', 'Suivi personnalisé'],
      rooms: '5 chambres, 4 SDB, salon, cuisine, bureau'
    },
    {
      id: 5,
      title: 'Villa Traditionnelle Moderne',
      surface: '280m²',
      price: '250,000',
      description: 'Fusion entre architecture traditionnelle sénégalaise et confort moderne. Cour intérieure et espaces de vie ouverts.',
      image: 'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Plans patrimoniaux PDF/DWG', 'Cour traditionnelle', 'Matériaux locaux', 'Ventilation naturelle', 'Guide culturel'],
      rooms: '4 chambres, 2 SDB, salon, cuisine, cour'
    },
    {
      id: 6,
      title: 'Villa R+1 Saint-Louis',
      surface: '320m²',
      price: '280,000',
      description: 'Villa à étage avec terrasse panoramique. Parfaite pour familles nombreuses avec espaces privés et communs bien définis.',
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Plans R+1 complets', 'Terrasse aménagée', 'Escalier design', 'Double circulation', 'Calculs structure'],
      rooms: '6 chambres, 4 SDB, double salon, cuisine'
    }
  ];

  const handlePurchase = (villa: any) => {
    const confirmed = window.confirm(
      `Confirmer l'achat du plan architectural "${villa.title}" pour ${villa.price} FCFA ?\n\nVous recevrez :\n- Plans PDF haute définition\n- Fichiers DWG modifiables\n- Notice technique complète\n- Support par email`
    );
    
    if (confirmed) {
      onPurchase(villa.id);
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Portfolio de Plans Architecturaux
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Collection exclusive de <strong>plans architecturaux complets</strong> pour villas résidentielles 
            sénégalaises. Chaque achat inclut les fichiers PDF et DWG prêts pour la construction.
          </p>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-green-800">
              <FileText size={20} />
              <span className="font-semibold">Ce que vous achetez : Plans architecturaux complets (PDF + DWG)</span>
            </div>
          </div>
        </div>

        {/* Villas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {villas.map((villa) => (
            <div key={villa.id} className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative overflow-hidden">
                <img 
                  src={villa.image} 
                  alt={villa.title}
                  className="w-full h-48 object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                  <button 
                    onClick={() => setSelectedProject(villa.id)}
                    className="bg-white/90 p-3 rounded-full hover:bg-white transition-colors"
                  >
                    <Eye className="text-gray-900" size={20} />
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Résidentiel
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 text-gray-900 px-2 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Ruler size={14} />
                    <span>{villa.surface}</span>
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{villa.title}</h3>
                <p className="text-gray-600 mb-3 text-sm">{villa.rooms}</p>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{villa.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{villa.price} FCFA</div>
                    <div className="text-xs text-gray-500">Plans complets PDF + DWG</div>
                  </div>
                </div>
                
                <button
                  onClick={() => handlePurchase(villa)}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <CreditCard size={16} />
                  <span>Acheter le Plan</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {(() => {
                  const villa = villas.find(v => v.id === selectedProject);
                  if (!villa) return null;
                  
                  return (
                    <>
                      <div className="flex justify-between items-start mb-6">
                        <h3 className="text-2xl font-bold text-gray-900">{villa.title}</h3>
                        <button 
                          onClick={() => setSelectedProject(null)}
                          className="p-2 hover:bg-gray-100 rounded-lg text-2xl"
                        >
                          ×
                        </button>
                      </div>
                      
                      <img 
                        src={villa.image} 
                        alt={villa.title}
                        className="w-full h-80 object-cover rounded-lg mb-6"
                      />
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Description du Plan</h4>
                          <p className="text-gray-600 mb-4">{villa.description}</p>
                          <p className="text-gray-600 mb-6"><strong>Configuration :</strong> {villa.rooms}</p>
                          
                          <h4 className="font-semibold text-gray-900 mb-3">Plans inclus dans l'achat</h4>
                          <ul className="space-y-2 text-gray-600">
                            {villa.features.map((feature, index) => (
                              <li key={index} className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="bg-green-50 rounded-lg p-6">
                          <div className="text-center mb-4">
                            <div className="flex items-center justify-center space-x-2 mb-2">
                              <Home className="text-green-600" size={24} />
                              <span className="text-lg font-semibold text-gray-900">Plan Architectural</span>
                            </div>
                            <div className="text-sm text-gray-600 mb-4">Surface : {villa.surface}</div>
                          </div>
                          
                          <div className="text-center mb-6">
                            <div className="text-3xl font-bold text-green-600 mb-2">{villa.price} FCFA</div>
                            <div className="text-sm text-gray-600">Téléchargement immédiat après paiement</div>
                          </div>
                          
                          <button 
                            onClick={() => {
                              handlePurchase(villa);
                              setSelectedProject(null);
                            }}
                            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                          >
                            <CreditCard size={16} />
                            <span>Acheter Maintenant</span>
                          </button>
                          
                          <div className="text-xs text-gray-500 text-center mt-3">
                            <p>✓ Paiement sécurisé</p>
                            <p>✓ Téléchargement immédiat</p>
                            <p>✓ Support technique inclus</p>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;