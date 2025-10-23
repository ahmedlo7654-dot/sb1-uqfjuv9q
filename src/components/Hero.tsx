import React from 'react';
import { ArrowRight, Award, Users, Download, FileText, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-16 bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="text-green-600" size={20} />
              <span className="text-green-700 font-medium">Dakar, Sénégal</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Plans Architecturaux
              <span className="text-green-600 block">de Villas Sénégalaises</span>
            </h1>
            
            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              Découvrez notre collection exclusive de <strong>plans architecturaux complets</strong> 
              pour villas résidentielles, spécialement conçus pour le climat et le style de vie sénégalais. 
              Téléchargez immédiatement vos plans PDF et DWG après achat.
            </p>
            
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mt-6 rounded-r-lg">
              <p className="text-yellow-800 font-medium">
                ⚠️ Important : Nous vendons les <strong>plans architecturaux</strong> (fichiers PDF/DWG), 
                pas les villas physiques. Parfait pour votre projet de construction !
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button 
                onClick={() => {
                  const element = document.getElementById('portfolio');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 text-lg font-semibold"
              >
                <span>Voir les Plans</span>
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'order' }))}
                className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg hover:bg-green-50 transition-colors text-lg font-semibold flex items-center justify-center space-x-2"
              >
                <FileText size={20} />
                <span>Devis Personnalisé IA</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <img 
                src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Villa moderne sénégalaise"
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-2">
                    <Award className="text-green-600" size={24} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">8+</div>
                  <div className="text-sm text-gray-600">Années d'expérience</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mx-auto mb-2">
                    <Users className="text-yellow-600" size={24} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">200+</div>
                  <div className="text-sm text-gray-600">Clients satisfaits</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mx-auto mb-2">
                    <Download className="text-orange-600" size={24} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Plans vendus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;