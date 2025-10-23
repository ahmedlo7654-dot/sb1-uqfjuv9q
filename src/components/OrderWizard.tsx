import React, { useState, useCallback } from 'react';
import { Upload, Home, MapPin, Layers, Users, ChefHat, Sofa, Trees, MessageSquare, CheckCircle, ArrowRight, ArrowLeft, FileText, Calculator, Building, Mail, Phone, DollarSign, User } from 'lucide-react';

interface FloorData {
  bedrooms: number;
  livingRooms: number;
  kitchens: number;
}

interface ProjectData {
  // Step 1: Name
  name: string;
  
  // Step 2: Geometer plan or dimensions
  hasGeometerPlan: boolean;
  geometerPlan: File | null;
  surfaceType: 'total' | 'dimensions';
  totalSurface: string;
  length: string;
  width: string;
  
  // Step 3: Number of floors
  floors: number;
  
  // Step 4: Floor configuration
  floorData: { [key: number]: FloorData };
  
  // Step 5: Garden/exterior spaces
  hasGarden: boolean;
  gardenDetails: string;
  
  // Step 6: Special options
  specialOptions: string;
  
  // Step 7: Location
  location: string;
  
  // Step 8: Budget
  budget: string;
  
  // Step 9: Contact info
  email: string;
  phone: string;
}

const OrderWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectData, setProjectData] = useState<ProjectData>({
    name: '',
    hasGeometerPlan: false,
    geometerPlan: null,
    surfaceType: 'total',
    totalSurface: '',
    length: '',
    width: '',
    floors: 1,
    floorData: {
      0: { bedrooms: 0, livingRooms: 0, kitchens: 0 }
    },
    hasGarden: false,
    gardenDetails: '',
    specialOptions: '',
    location: 'Dakar, Liberté 6 Extension, Sénégal',
    budget: '',
    email: '',
    phone: ''
  });

  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 10; // 9 questions + 1 summary

  const handleFileUpload = useCallback((files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (file.size > maxSize) {
        alert('Le fichier est trop volumineux. Taille maximum : 10MB');
        return;
      }
      
      if (file.type.includes('image') || file.type.includes('pdf')) {
        setProjectData(prev => ({ ...prev, geometerPlan: file }));
      } else {
        alert('Format de fichier non supporté. Utilisez PDF, JPG ou PNG.');
      }
    }
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFileUpload(e.dataTransfer.files);
  }, [handleFileUpload]);

  const updateFloorData = (floor: number, field: keyof FloorData, value: any) => {
    setProjectData(prev => ({
      ...prev,
      floorData: {
        ...prev.floorData,
        [floor]: {
          ...prev.floorData[floor],
          [field]: value
        }
      }
    }));
  };

  const initializeFloorData = (numFloors: number) => {
    const newFloorData: { [key: number]: FloorData } = {};
    for (let i = 0; i < numFloors; i++) {
      newFloorData[i] = projectData.floorData[i] || {
        bedrooms: 0,
        livingRooms: 0,
        kitchens: 0
      };
    }
    return newFloorData;
  };

  const handleFloorsChange = (numFloors: number) => {
    setProjectData(prev => ({
      ...prev,
      floors: numFloors,
      floorData: initializeFloorData(numFloors)
    }));
  };

  const getFloorName = (floor: number) => {
    if (floor === 0) return 'Rez-de-chaussée';
    return `R+${floor}`;
  };

  const getAIMessage = () => {
    switch (currentStep) {
      case 1:
        return "Bonjour ! Je suis votre assistant IA pour créer un devis personnalisé de plan de villa au Sénégal. Commençons par faire connaissance. Quel est votre nom et prénom ?";
      case 2:
        return `Parfait ${projectData.name} ! Maintenant, avez-vous un plan fourni par un géomètre que vous souhaitez joindre ? Si oui, vous pouvez l'uploader. Sinon, je vous demanderai les dimensions de votre terrain.`;
      case 3:
        return "Excellent ! Maintenant, combien d'étages souhaitez-vous pour votre villa ? Vous pouvez choisir entre RDC seulement, R+1, R+2, etc.";
      case 4:
        return `Parfait ! Maintenant, détaillons la configuration de chaque étage de votre villa. Je vais vous poser des questions spécifiques pour chaque niveau.`;
      case 5:
        return "Maintenant, parlons des espaces extérieurs. Souhaitez-vous un jardin ou des espaces extérieurs spécifiques pour votre villa ?";
      case 6:
        return "Avez-vous des options particulières ou des remarques spéciales à ajouter pour votre projet de villa ?";
      case 7:
        return "Quelle est la localisation précise de votre projet ? J'ai pré-rempli avec Dakar, Liberté 6 Extension, mais vous pouvez modifier si nécessaire.";
      case 8:
        return "Quel est votre budget approximatif pour la réalisation des plans architecturaux ?";
      case 9:
        return "Dernière étape ! J'ai besoin de vos coordonnées pour vous recontacter avec votre devis personnalisé.";
      case 10:
        return "Voici le récapitulatif complet de votre demande. Vérifiez que tout est correct avant de valider l'envoi de votre devis.";
      default:
        return "Je suis là pour vous accompagner dans votre projet !";
    }
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return projectData.name.trim() !== '';
      case 2:
        if (projectData.hasGeometerPlan) {
          return projectData.geometerPlan !== null;
        } else {
          return projectData.surfaceType === 'total' 
            ? projectData.totalSurface.trim() !== ''
            : projectData.length.trim() !== '' && projectData.width.trim() !== '';
        }
      case 3:
        return projectData.floors > 0;
      case 4:
        return Object.values(projectData.floorData).every(floor => 
          floor.bedrooms >= 0 && floor.livingRooms >= 0 && floor.kitchens >= 0
        );
      case 5:
        return true; // Garden is optional
      case 6:
        return true; // Special options are optional
      case 7:
        return projectData.location.trim() !== '';
      case 8:
        return projectData.budget !== '';
      case 9:
        return projectData.email.trim() !== '' && projectData.phone.trim() !== '';
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Prepare email content
    const emailContent = `
NOUVEAU DEVIS PERSONNALISÉ - PLAN DE VILLA SÉNÉGAL

=== INFORMATIONS CLIENT ===
Nom: ${projectData.name}
Email: ${projectData.email}
Téléphone: ${projectData.phone}

=== PROJET ===
Localisation: ${projectData.location}

=== TERRAIN ===
${projectData.hasGeometerPlan 
  ? `Plan géomètre fourni: ${projectData.geometerPlan?.name || 'Oui'}`
  : projectData.surfaceType === 'total' 
    ? `Surface totale: ${projectData.totalSurface} m²`
    : `Dimensions: ${projectData.length} × ${projectData.width} m (${parseInt(projectData.length || '0') * parseInt(projectData.width || '0')} m²)`
}

=== BÂTIMENT ===
Nombre d'étages: ${projectData.floors} (${projectData.floors === 1 ? 'RDC' : `RDC + ${projectData.floors - 1}`})

=== CONFIGURATION PAR ÉTAGE ===
${Object.entries(projectData.floorData).map(([floor, data]) => `
${getFloorName(parseInt(floor))}:
- ${data.bedrooms} chambre(s)
- ${data.livingRooms} salon(s)
- ${data.kitchens} cuisine(s)
`).join('')}

=== ESPACES EXTÉRIEURS ===
Jardin souhaité: ${projectData.hasGarden ? 'Oui' : 'Non'}
${projectData.gardenDetails ? `Détails: ${projectData.gardenDetails}` : ''}

=== OPTIONS PARTICULIÈRES ===
${projectData.specialOptions || 'Aucune'}

=== BUDGET ===
${projectData.budget}

---
Demande générée automatiquement depuis le site ArchiPlans Sénégal
    `;

    try {
      // Simulate sending email (in real implementation, you would use a backend service)
      console.log('Email content to send to ahmedlo.7654@gmail.com:', emailContent);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert(`Merci ${projectData.name} ! Votre demande de devis a été envoyée avec succès à notre équipe. Nous vous recontacterons sous 24h à l'adresse ${projectData.email} ou au ${projectData.phone}.`);
      
      // Reset form or redirect
      window.dispatchEvent(new CustomEvent('navigate', { detail: 'home' }));
    } catch (error) {
      alert('Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter directement.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <User className="text-blue-600" size={20} />
                <h3 className="font-semibold text-blue-900">Question 1 : Votre identité</h3>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quel est votre nom et prénom ? *
                </label>
                <input
                  type="text"
                  value={projectData.name}
                  onChange={(e) => setProjectData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Votre nom complet"
                  required
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Upload className="text-green-600" size={20} />
                <h3 className="font-semibold text-green-900">Question 2 : Plan de géomètre</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasGeometerPlan"
                      checked={projectData.hasGeometerPlan}
                      onChange={() => setProjectData(prev => ({ ...prev, hasGeometerPlan: true }))}
                      className="text-green-600"
                    />
                    <span>Oui, j'ai un plan de géomètre</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasGeometerPlan"
                      checked={!projectData.hasGeometerPlan}
                      onChange={() => setProjectData(prev => ({ ...prev, hasGeometerPlan: false }))}
                      className="text-green-600"
                    />
                    <span>Non, je donnerai les dimensions</span>
                  </label>
                </div>

                {projectData.hasGeometerPlan ? (
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    {projectData.geometerPlan ? (
                      <div className="space-y-3">
                        <CheckCircle className="mx-auto text-green-600" size={48} />
                        <p className="font-medium text-green-900">{projectData.geometerPlan.name}</p>
                        <p className="text-sm text-green-700">
                          Fichier téléversé avec succès ({(projectData.geometerPlan.size / 1024 / 1024).toFixed(1)} MB)
                        </p>
                        <button
                          onClick={() => setProjectData(prev => ({ ...prev, geometerPlan: null }))}
                          className="text-red-600 hover:text-red-700 text-sm underline"
                        >
                          Supprimer le fichier
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="mx-auto text-gray-400" size={48} />
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            Glissez votre plan ici ou cliquez pour sélectionner
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            Formats acceptés: PDF, JPG, PNG (max 10MB)
                          </p>
                        </div>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileUpload(e.target.files)}
                          className="hidden"
                          id="file-upload"
                        />
                        <label
                          htmlFor="file-upload"
                          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 cursor-pointer transition-colors font-medium"
                        >
                          Choisir un fichier
                        </label>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex space-x-4">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="surfaceType"
                          value="total"
                          checked={projectData.surfaceType === 'total'}
                          onChange={(e) => setProjectData(prev => ({ ...prev, surfaceType: e.target.value as 'total' | 'dimensions' }))}
                          className="text-green-600"
                        />
                        <span>Surface totale</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="surfaceType"
                          value="dimensions"
                          checked={projectData.surfaceType === 'dimensions'}
                          onChange={(e) => setProjectData(prev => ({ ...prev, surfaceType: e.target.value as 'total' | 'dimensions' }))}
                          className="text-green-600"
                        />
                        <span>Longueur × Largeur</span>
                      </label>
                    </div>

                    {projectData.surfaceType === 'total' ? (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Surface souhaitée (m²) *
                        </label>
                        <input
                          type="number"
                          value={projectData.totalSurface}
                          onChange={(e) => setProjectData(prev => ({ ...prev, totalSurface: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          placeholder="Ex: 200"
                          min="1"
                          required
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Longueur (m) *
                          </label>
                          <input
                            type="number"
                            value={projectData.length}
                            onChange={(e) => setProjectData(prev => ({ ...prev, length: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            placeholder="Ex: 25"
                            min="1"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Largeur (m) *
                          </label>
                          <input
                            type="number"
                            value={projectData.width}
                            onChange={(e) => setProjectData(prev => ({ ...prev, width: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            placeholder="Ex: 20"
                            min="1"
                            required
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-indigo-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Layers className="text-indigo-600" size={20} />
                <h3 className="font-semibold text-indigo-900">Question 3 : Nombre d'étages</h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleFloorsChange(num)}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      projectData.floors === num
                        ? 'border-indigo-600 bg-indigo-100 text-indigo-900'
                        : 'border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
                    }`}
                  >
                    <div className="text-center">
                      <Building className="mx-auto mb-2" size={24} />
                      <div className="text-lg font-bold">{num}</div>
                      <div className="text-xs">
                        {num === 1 ? 'RDC' : `RDC + ${num - 1}`}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="bg-yellow-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Home className="text-yellow-600" size={20} />
                <h3 className="font-semibold text-yellow-900">Question 4 : Configuration par étage</h3>
              </div>
              
              {Array.from({ length: projectData.floors }, (_, i) => (
                <div key={i} className="bg-white rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-gray-900 mb-3">{getFloorName(i)}</h4>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Users className="inline mr-1" size={16} />
                        Nombre de chambres
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={projectData.floorData[i]?.bedrooms || 0}
                        onChange={(e) => updateFloorData(i, 'bedrooms', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Sofa className="inline mr-1" size={16} />
                        Nombre de salons
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="5"
                        value={projectData.floorData[i]?.livingRooms || 0}
                        onChange={(e) => updateFloorData(i, 'livingRooms', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <ChefHat className="inline mr-1" size={16} />
                        Nombre de cuisines
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="3"
                        value={projectData.floorData[i]?.kitchens || 0}
                        onChange={(e) => updateFloorData(i, 'kitchens', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Trees className="text-green-600" size={20} />
                <h3 className="font-semibold text-green-900">Question 5 : Jardin et espaces extérieurs</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasGarden"
                      checked={projectData.hasGarden}
                      onChange={() => setProjectData(prev => ({ ...prev, hasGarden: true }))}
                      className="text-green-600"
                    />
                    <span>Oui, je souhaite un jardin ou des espaces extérieurs</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasGarden"
                      checked={!projectData.hasGarden}
                      onChange={() => setProjectData(prev => ({ ...prev, hasGarden: false }))}
                      className="text-green-600"
                    />
                    <span>Non, pas d'espaces extérieurs particuliers</span>
                  </label>
                </div>

                {projectData.hasGarden && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Précisez vos souhaits pour les espaces extérieurs
                    </label>
                    <textarea
                      value={projectData.gardenDetails}
                      onChange={(e) => setProjectData(prev => ({ ...prev, gardenDetails: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      rows={3}
                      placeholder="Ex: jardin tropical, terrasse couverte, piscine, cour intérieure..."
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="bg-purple-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <MessageSquare className="text-purple-600" size={20} />
                <h3 className="font-semibold text-purple-900">Question 6 : Options particulières</h3>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Avez-vous des options ou remarques particulières à ajouter ?
                </label>
                <textarea
                  value={projectData.specialOptions}
                  onChange={(e) => setProjectData(prev => ({ ...prev, specialOptions: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  rows={4}
                  placeholder="Ex: style architectural souhaité, matériaux préférés, contraintes particulières, normes spécifiques au Sénégal..."
                />
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div className="bg-orange-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="text-orange-600" size={20} />
                <h3 className="font-semibold text-orange-900">Question 7 : Localisation du projet</h3>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quelle est la localisation précise de votre projet ? *
                </label>
                <input
                  type="text"
                  value={projectData.location}
                  onChange={(e) => setProjectData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Ville, quartier, région - Sénégal"
                  required
                />
                <p className="text-sm text-gray-500 mt-2">
                  Cette information est importante pour adapter le plan aux normes locales et au climat sénégalais.
                </p>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <DollarSign className="text-blue-600" size={20} />
                <h3 className="font-semibold text-blue-900">Question 8 : Budget pour les plans</h3>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quel est votre budget pour la réalisation des plans architecturaux ? *
                </label>
                <select
                  value={projectData.budget}
                  onChange={(e) => setProjectData(prev => ({ ...prev, budget: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Sélectionnez votre budget</option>
                  <option value="100000-200000">100 000 - 200 000 FCFA</option>
                  <option value="200000-300000">200 000 - 300 000 FCFA</option>
                  <option value="300000-500000">300 000 - 500 000 FCFA</option>
                  <option value="500000-1000000">500 000 - 1 000 000 FCFA</option>
                  <option value="1000000+">Plus de 1 000 000 FCFA</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 9:
        return (
          <div className="space-y-6">
            <div className="bg-teal-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Mail className="text-teal-600" size={20} />
                <h3 className="font-semibold text-teal-900">Question 9 : Vos coordonnées</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Votre adresse email *
                  </label>
                  <input
                    type="email"
                    value={projectData.email}
                    onChange={(e) => setProjectData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Votre numéro de téléphone *
                  </label>
                  <input
                    type="tel"
                    value={projectData.phone}
                    onChange={(e) => setProjectData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="+221 XX XXX XX XX"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 10:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <CheckCircle className="text-green-600" size={20} />
                <h3 className="font-semibold text-green-900">Récapitulatif de votre demande</h3>
              </div>
              
              <div className="space-y-6">
                {/* Client Info */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Informations client</h4>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <p><strong>Nom:</strong> {projectData.name}</p>
                    <p><strong>Email:</strong> {projectData.email}</p>
                    <p><strong>Téléphone:</strong> {projectData.phone}</p>
                  </div>
                </div>
                
                {/* Location */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Localisation</h4>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <p>{projectData.location}</p>
                  </div>
                </div>
                
                {/* Terrain */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Terrain</h4>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    {projectData.hasGeometerPlan ? (
                      <p><strong>Plan géomètre:</strong> {projectData.geometerPlan?.name || 'Fourni'}</p>
                    ) : (
                      <p>
                        <strong>Surface:</strong> {projectData.surfaceType === 'total' 
                          ? `${projectData.totalSurface} m²`
                          : `${projectData.length} × ${projectData.width} m (${parseInt(projectData.length || '0') * parseInt(projectData.width || '0')} m²)`
                        }
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Building */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Bâtiment</h4>
                  <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                    <p><strong>Étages:</strong> {projectData.floors} ({projectData.floors === 1 ? 'RDC' : `RDC + ${projectData.floors - 1}`})</p>
                    <p><strong>Budget:</strong> {projectData.budget}</p>
                  </div>
                </div>
                
                {/* Floor Details */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Configuration par étage</h4>
                  <div className="space-y-2">
                    {Object.entries(projectData.floorData).map(([floor, data]) => (
                      <div key={floor} className="bg-white rounded-lg p-4">
                        <div className="font-medium text-gray-800 mb-2">{getFloorName(parseInt(floor))}</div>
                        <div className="text-sm text-gray-600 grid grid-cols-3 gap-2">
                          <span>{data.bedrooms} chambre(s)</span>
                          <span>{data.livingRooms} salon(s)</span>
                          <span>{data.kitchens} cuisine(s)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Garden */}
                {projectData.hasGarden && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Espaces extérieurs</h4>
                    <div className="bg-white rounded-lg p-4 text-sm text-gray-600">
                      <p><strong>Jardin souhaité:</strong> Oui</p>
                      {projectData.gardenDetails && <p><strong>Détails:</strong> {projectData.gardenDetails}</p>}
                    </div>
                  </div>
                )}
                
                {/* Special Options */}
                {projectData.specialOptions && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Options particulières</h4>
                    <div className="bg-white rounded-lg p-4 text-sm text-gray-600">{projectData.specialOptions}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'home' }))}
            className="mb-4 text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 mx-auto"
          >
            <ArrowLeft size={16} />
            <span>Retour à l'accueil</span>
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Devis Personnalisé - Plans de Villa Sénégal
          </h1>
          <p className="text-lg text-gray-600">
            Notre assistant IA vous guide pour obtenir un devis sur mesure
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Question {currentStep} sur {totalSteps - 1}</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% complété</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* AI Assistant */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">IA</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Assistant IA</h3>
                  <p className="text-sm text-gray-500">Devis Sénégal</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4">
                <p className="text-gray-800 text-sm leading-relaxed">
                  {getAIMessage()}
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {renderStep()}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
                    currentStep === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <ArrowLeft size={16} />
                  <span>Précédent</span>
                </button>

                {currentStep === totalSteps ? (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !canProceedToNextStep()}
                    className={`flex items-center space-x-2 px-8 py-3 rounded-lg transition-colors font-semibold ${
                      isSubmitting || !canProceedToNextStep()
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-green-600 to-blue-600 text-white hover:from-green-700 hover:to-blue-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle size={16} />
                        <span>Confirmer et envoyer</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
                    disabled={!canProceedToNextStep()}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors font-semibold ${
                      canProceedToNextStep()
                        ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span>Suivant</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderWizard;