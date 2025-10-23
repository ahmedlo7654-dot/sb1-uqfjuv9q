import React, { useState } from 'react';
import { Mail, Phone, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface ForgotPasswordFormProps {
  onSuccess: (contact: string) => void;
  onBack: () => void;
}

const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onSuccess, onBack }) => {
  const { requestPasswordReset, isLoading, error, clearError } = useAuth();
  const [contactMethod, setContactMethod] = useState<'email' | 'phone'>('email');
  const [contact, setContact] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!contact.trim()) {
      errors.contact = contactMethod === 'email' ? 'Email requis' : 'Numéro de téléphone requis';
    } else if (contactMethod === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      errors.contact = 'Format d\'email invalide';
    } else if (contactMethod === 'phone' && !/^\+221\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/.test(contact)) {
      errors.contact = 'Format: +221 XX XXX XX XX';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    
    if (!validateForm()) return;

    const result = await requestPasswordReset(contact);
    
    if (result.success) {
      onSuccess(contact);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Mot de passe oublié</h2>
        <p className="text-gray-600">
          Choisissez comment vous souhaitez recevoir le code de réinitialisation
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contact Method Selection */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Méthode de récupération</h3>
          
          <div className="grid gap-3">
            <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
              contactMethod === 'email' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
            }`}>
              <input
                type="radio"
                name="contactMethod"
                value="email"
                checked={contactMethod === 'email'}
                onChange={(e) => setContactMethod(e.target.value as 'email')}
                className="sr-only"
              />
              <Mail className="text-blue-600 mr-3" size={20} />
              <div>
                <div className="font-medium text-gray-900">Par email</div>
                <div className="text-sm text-gray-500">Recevoir le code par email</div>
              </div>
            </label>

            <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
              contactMethod === 'phone' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
            }`}>
              <input
                type="radio"
                name="contactMethod"
                value="phone"
                checked={contactMethod === 'phone'}
                onChange={(e) => setContactMethod(e.target.value as 'phone')}
                className="sr-only"
              />
              <Phone className="text-blue-600 mr-3" size={20} />
              <div>
                <div className="font-medium text-gray-900">Par SMS</div>
                <div className="text-sm text-gray-500">Recevoir le code par SMS</div>
              </div>
            </label>
          </div>
        </div>

        {/* Contact Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {contactMethod === 'email' ? (
              <>
                <Mail className="inline mr-1" size={16} />
                Adresse email
              </>
            ) : (
              <>
                <Phone className="inline mr-1" size={16} />
                Numéro de téléphone
              </>
            )}
          </label>
          <input
            type={contactMethod === 'email' ? 'email' : 'tel'}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              formErrors.contact ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder={contactMethod === 'email' ? 'votre@email.com' : '+221 XX XXX XX XX'}
          />
          {formErrors.contact && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {formErrors.contact}
            </p>
          )}
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <CheckCircle className="text-blue-600 mt-0.5" size={16} />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Prochaine étape</p>
              <p>
                Un code de vérification sera envoyé à votre{' '}
                {contactMethod === 'email' ? 'adresse email' : 'numéro de téléphone'}.
                Vous pourrez ensuite choisir un nouveau mot de passe.
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 flex items-center">
              <AlertCircle size={16} className="mr-2" />
              {error}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors font-medium disabled:opacity-50"
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Envoi...</span>
            </div>
          ) : (
            'Envoyer le code'
          )}
        </button>

        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-800 py-2"
        >
          <ArrowLeft size={16} />
          <span>Retour à la connexion</span>
        </button>
      </form>

      {/* Help */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Besoin d'aide ?</h4>
        <p className="text-sm text-gray-600">
          Si vous ne vous souvenez plus de votre email ou téléphone, 
          contactez notre support à{' '}
          <a href="mailto:support@archiplans.sn" className="text-blue-600 hover:text-blue-700">
            support@archiplans.sn
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;