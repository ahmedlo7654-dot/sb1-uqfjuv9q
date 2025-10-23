import React from 'react';
import { Download, Lock, CheckCircle, FileText, AlertCircle } from 'lucide-react';

interface DownloadsProps {
  purchasedPlans: number[];
}

const Downloads: React.FC<DownloadsProps> = ({ purchasedPlans }) => {
  const villas = [
    {
      id: 1,
      title: 'Villa Moderne Dakar',
      surface: '180m²',
      price: '180,000 FCFA',
      pdfUrl: '/plans/villa-moderne-dakar.pdf',
      dwgUrl: '/plans/villa-moderne-dakar.dwg'
    },
    {
      id: 2,
      title: 'Villa Familiale Thiès',
      surface: '220m²',
      price: '220,000 FCFA',
      pdfUrl: '/plans/villa-familiale-thies.pdf',
      dwgUrl: '/plans/villa-familiale-thies.dwg'
    },
    {
      id: 3,
      title: 'Villa Économique Rufisque',
      surface: '150m²',
      price: '150,000 FCFA',
      pdfUrl: '/plans/villa-economique-rufisque.pdf',
      dwgUrl: '/plans/villa-economique-rufisque.dwg'
    },
    {
      id: 4,
      title: 'Villa Prestige Almadies',
      surface: '350m²',
      price: '300,000 FCFA',
      pdfUrl: '/plans/villa-prestige-almadies.pdf',
      dwgUrl: '/plans/villa-prestige-almadies.dwg'
    },
    {
      id: 5,
      title: 'Villa Traditionnelle Moderne',
      surface: '280m²',
      price: '250,000 FCFA',
      pdfUrl: '/plans/villa-traditionnelle-moderne.pdf',
      dwgUrl: '/plans/villa-traditionnelle-moderne.dwg'
    },
    {
      id: 6,
      title: 'Villa R+1 Saint-Louis',
      surface: '320m²',
      price: '280,000 FCFA',
      pdfUrl: '/plans/villa-r1-saint-louis.pdf',
      dwgUrl: '/plans/villa-r1-saint-louis.dwg'
    }
  ];

  const handleDownload = (url: string, filename: string) => {
    // Simulate download
    alert(`Téléchargement de ${filename} en cours...\n\nNote: Dans un environnement de production, le fichier serait téléchargé automatiquement.`);
    
    // In a real application, you would trigger the actual download
    // const link = document.createElement('a');
    // link.href = url;
    // link.download = filename;
    // link.click();
  };

  return (
    <section id="downloads" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mes Téléchargements
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Accédez à vos plans architecturaux achetés. Téléchargez les fichiers PDF et DWG 
            de vos villas sénégalaises.
          </p>
        </div>

        {purchasedPlans.length === 0 ? (
          <div className="text-center py-16">
            <Lock className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Aucun plan acheté
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Vous n'avez pas encore acheté de plans. Visitez notre portfolio pour découvrir 
              nos villas et acheter vos plans architecturaux.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('portfolio');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Voir le Portfolio
            </button>
          </div>
        ) : (
          <>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
              <div className="flex items-center space-x-2 text-green-800">
                <CheckCircle size={20} />
                <span className="font-semibold">
                  {purchasedPlans.length} plan{purchasedPlans.length > 1 ? 's' : ''} acheté{purchasedPlans.length > 1 ? 's' : ''}
                </span>
              </div>
              <p className="text-green-700 text-sm mt-1">
                Vos fichiers sont disponibles en téléchargement permanent. Conservez vos liens !
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {villas
                .filter(villa => purchasedPlans.includes(villa.id))
                .map((villa) => (
                  <div key={villa.id} className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <CheckCircle className="text-green-600" size={20} />
                      <span className="text-green-600 font-semibold text-sm">Plan Acheté</span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{villa.title}</h3>
                    <p className="text-gray-600 mb-4">{villa.surface} • {villa.price}</p>
                    
                    <div className="space-y-3">
                      <button
                        onClick={() => handleDownload(villa.pdfUrl, `${villa.title} - Plans PDF.pdf`)}
                        className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center space-x-2"
                      >
                        <FileText size={16} />
                        <span>Télécharger PDF</span>
                      </button>
                      
                      <button
                        onClick={() => handleDownload(villa.dwgUrl, `${villa.title} - Plans DWG.dwg`)}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2"
                      >
                        <Download size={16} />
                        <span>Télécharger DWG</span>
                      </button>
                    </div>
                    
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600">
                        <strong>Inclus :</strong> Plans architecturaux, façades, coupes, 
                        détails techniques, notice descriptive
                      </p>
                    </div>
                  </div>
                ))}
            </div>

            <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-yellow-900 mb-2">Support Technique</h4>
                  <p className="text-yellow-800 text-sm mb-3">
                    Besoin d'aide avec vos plans ? Notre équipe est disponible pour vous accompagner :
                  </p>
                  <ul className="text-yellow-800 text-sm space-y-1">
                    <li>• Email : archiplansn@gmail.com</li>
                    <li>• Téléphone : +221 77 653 93 29</li>
                    <li>• Support technique gratuit pendant 6 mois</li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Downloads;