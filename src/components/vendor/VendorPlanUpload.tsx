import React, { useState } from 'react';
import { Upload, FileText, Image, X, Plus, ArrowLeft } from 'lucide-react';

interface VendorPlanUploadProps {
  onAdd: (plan: any) => void;
  onViewChange: (view: string) => void;
}

const VendorPlanUpload: React.FC<VendorPlanUploadProps> = ({ onAdd, onViewChange }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Résidentiel',
    surface: '',
    price: '',
    status: 'draft' as 'draft' | 'pending',
    files: [] as File[],
    images: [] as File[]
  });

  const [dragActive, setDragActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const categories = ['Résidentiel', 'Commercial', 'Industriel', 'Infrastructure', 'Extension', 'Rénovation'];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    const planFiles = files.filter(file => 
      file.type === 'application/pdf' || 
      file.name.toLowerCase().endsWith('.dwg') ||
      file.name.toLowerCase().endsWith('.dxf')
    );

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageFiles],
      files: [...prev.files, ...planFiles]
    }));
  };

  const removeFile = (index: number, type: 'images' | 'files') => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPlan = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      surface: parseInt(formData.surface),
      price: parseInt(formData.price),
      status: formData.status,
      images: formData.images.length > 0 
        ? ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600']
        : ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600'],
      files: formData.files.map(file => ({ 
        type: file.name.split('.').pop()?.toUpperCase() || 'PDF', 
        url: '#',
        size: (file.size / 1024 / 1024).toFixed(1) + ' MB'
      }))
    };

    onAdd(newPlan);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      category: 'Résidentiel',
      surface: '',
      price: '',
      status: 'draft',
      files: [],
      images: []
    });

    alert('Plan ajouté avec succès !');
    onViewChange('plans');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Informations générales</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre du plan *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Villa moderne 200m² avec piscine"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description détaillée *
              </label>
              <textarea
                required
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Décrivez votre plan en détail : nombre de pièces, style architectural, spécificités techniques..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Surface (m²) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.surface}
                  onChange={(e) => setFormData(prev => ({ ...prev, surface: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="200"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prix de vente (FCFA) *
              </label>
              <input
                type="number"
                required
                min="1000"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="250000"
              />
              <p className="text-sm text-gray-500 mt-1">
                Vous recevrez 80% du prix de vente (commission plateforme : 20%)
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Fichiers et images</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fichiers de plans (PDF, DWG, DXF) *
              </label>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Glissez vos fichiers ici ou cliquez pour sélectionner
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Formats acceptés: PDF, DWG, DXF (max 50MB par fichier)
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png"
                  onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 cursor-pointer transition-colors font-medium"
                >
                  Choisir des fichiers
                </label>
              </div>

              {/* File List */}
              {(formData.files.length > 0 || formData.images.length > 0) && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-medium text-gray-900">Fichiers ajoutés</h4>
                  
                  {formData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="text-blue-600" size={24} />
                        <div>
                          <div className="font-medium text-gray-900">{file.name}</div>
                          <div className="text-sm text-gray-500">
                            {file.type} • {(file.size / 1024 / 1024).toFixed(1)} MB
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index, 'files')}
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ))}
                  
                  {formData.images.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Image className="text-green-600" size={24} />
                        <div>
                          <div className="font-medium text-gray-900">{file.name}</div>
                          <div className="text-sm text-gray-500">
                            Image • {(file.size / 1024 / 1024).toFixed(1)} MB
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index, 'images')}
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-900 mb-2">Conseils pour vos fichiers</h4>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Incluez les plans, façades, coupes et détails techniques</li>
                <li>• Ajoutez des images de rendu 3D si disponibles</li>
                <li>• Vérifiez que tous les fichiers sont lisibles et complets</li>
                <li>• Les fichiers DWG permettent aux acheteurs de modifier les plans</li>
              </ul>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Publication</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Statut de publication
              </label>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="draft"
                    checked={formData.status === 'draft'}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as 'draft' | 'pending' }))}
                    className="mt-1 text-blue-600"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Enregistrer comme brouillon</div>
                    <div className="text-sm text-gray-500">
                      Le plan sera sauvegardé mais ne sera pas visible sur la marketplace
                    </div>
                  </div>
                </label>
                
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="pending"
                    checked={formData.status === 'pending'}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as 'draft' | 'pending' }))}
                    className="mt-1 text-blue-600"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Soumettre pour validation</div>
                    <div className="text-sm text-gray-500">
                      Le plan sera examiné par notre équipe avant publication (24-48h)
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Processus de validation</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Vérification de la qualité des fichiers</li>
                <li>• Contrôle de la conformité des informations</li>
                <li>• Validation du contenu technique</li>
                <li>• Notification par email du résultat</li>
              </ul>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-medium text-gray-900 mb-4">Récapitulatif</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Titre:</span>
                  <span className="font-medium">{formData.title || 'Non défini'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Catégorie:</span>
                  <span className="font-medium">{formData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Surface:</span>
                  <span className="font-medium">{formData.surface || 'Non définie'} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Prix:</span>
                  <span className="font-medium">{formData.price ? parseInt(formData.price).toLocaleString() : 'Non défini'} FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fichiers:</span>
                  <span className="font-medium">{formData.files.length} fichier(s)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Images:</span>
                  <span className="font-medium">{formData.images.length} image(s)</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return formData.title && formData.description && formData.surface && formData.price;
      case 2:
        return formData.files.length > 0;
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onViewChange('plans')}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft size={16} />
            <span>Retour à mes plans</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Ajouter un nouveau plan
          </h1>
          <p className="text-gray-600">
            Partagez vos créations avec la communauté et générez des revenus
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-24 h-1 mx-4 ${
                    step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Informations</span>
            <span>Fichiers</span>
            <span>Publication</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8">
          {renderStep()}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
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

            {currentStep === 3 ? (
              <button
                type="submit"
                className="flex items-center space-x-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Plus size={16} />
                <span>
                  {formData.status === 'draft' ? 'Enregistrer le brouillon' : 'Soumettre pour validation'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCurrentStep(Math.min(3, currentStep + 1))}
                disabled={!canProceedToNextStep()}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors font-medium ${
                  canProceedToNextStep()
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <span>Suivant</span>
                <ArrowLeft size={16} className="rotate-180" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default VendorPlanUpload;