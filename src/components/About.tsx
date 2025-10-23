import React from 'react';
import { CheckCircle, Target, Lightbulb, Shield } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: CheckCircle,
      title: 'Conformité Réglementaire',
      description: 'Tous nos plans respectent les normes en vigueur et les réglementations de construction.'
    },
    {
      icon: Target,
      title: 'Précision Technique',
      description: 'Calculs de béton armé certifiés et détails constructifs optimisés pour vos projets.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Solutions architecturales modernes intégrant les dernières technologies du bâtiment.'
    },
    {
      icon: Shield,
      title: 'Garantie Qualité',
      description: 'Engagement de qualité avec support technique et mises à jour des plans si nécessaire.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi Choisir Nos Plans ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fort de plus de 15 années d'expérience en architecture et ingénierie, 
            nous proposons des plans techniques de haute qualité adaptés à tous vos besoins.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center group hover:shadow-lg rounded-xl p-6 transition-shadow">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                  <Icon className="text-blue-600" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Notre Expertise à Votre Service
              </h3>
              <p className="text-gray-600 mb-6">
                Architecte DPLG et ingénieur structure, je mets mon expertise au service de vos projets. 
                Chaque plan est soigneusement conçu pour allier esthétique, fonctionnalité et performance technique.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span>Plans architecturaux complets (façades, coupes, plans)</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span>Calculs de structure béton armé certifiés</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span>Détails constructifs et spécifications techniques</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span>Support et conseils personnalisés</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3862370/pexels-photo-3862370.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Architecte au travail"
                className="rounded-xl w-full h-80 object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;