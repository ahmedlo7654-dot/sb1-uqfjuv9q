import React, { useState } from 'react';
import { User, Mail, Phone, Building, Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface SignupFormProps {
  onSuccess: () => void;
  onSwitchToLogin: () => void;
}

const SignupForm: React.FC<SignupFormProps> = ({ onSuccess, onSwitchToLogin }) => {
  const { signup, isLoading, error, clearError } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [authMethod, setAuthMethod] = useState<'email' | 'google' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    business_name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.full_name.trim()) {
      errors.full_name = 'Le nom complet est requis';
    }
    
    if (authMethod === 'email') {
      if (!formData.email.trim()) {
        errors.email = 'L\'email est requis';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Format d\'email invalide';
      }
      
      if (!formData.password) {
        errors.password = 'Le mot de passe est requis';
      } else if (formData.password.length < 8) {
        errors.password = 'Le mot de passe doit contenir au moins 8 caractères';
      }
      
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Les mots de passe ne correspondent pas';
      }
    } else if (authMethod === 'phone') {
      if (!formData.phone.trim()) {
        errors.phone = 'Le numéro de téléphone est requis';
      } else if (!/^\+221\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/.test(formData.phone)) {
        errors.phone = 'Format: +221 XX XXX XX XX';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.acceptTerms) {
      errors.acceptTerms = 'Vous devez accepter les conditions d\'utilisation';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    clearError();
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    
    if (!validateStep2()) return;

    const result = await signup({
      full_name: formData.full_name,
      business_name: formData.business_name || undefined,
      email: authMethod === 'email' ? formData.email : undefined,
      phone: authMethod === 'phone' ? formData.phone : undefined,
      password: authMethod === 'email' ? formData.password : undefined,
      auth_method: authMethod,
    });

    if (result.success) {
      if (result.requiresOTP) {
        // Redirect to OTP verification
        onSuccess();
      } else {
        // Direct success (Google OAuth)
        onSuccess();
      }
    }
  };

  const handleGoogleSignup = () => {
    // Simulate Google OAuth
    setAuthMethod('google');
    setFormData(prev => ({
      ...prev,
      full_name: 'Utilisateur Google',
      email: 'user@gmail.com'
    }));
    
    signup({
      full_name: 'Utilisateur Google',
      email: 'user@gmail.com',
      auth_method: 'google',
    }).then(result => {
      if (result.success) {
        onSuccess();
      }
    });
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Créer votre compte vendeur</h2>
        <p className="text-gray-600">Choisissez votre méthode d'inscription préférée</p>
      </div>

      {/* Auth Method Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Méthode d'inscription</h3>
        
        <div className="grid gap-3">
          <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            authMethod === 'email' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="authMethod"
              value="email"
              checked={authMethod === 'email'}
              onChange={(e) => setAuthMethod(e.target.value as 'email')}
              className="sr-only"
            />
            <Mail className="text-blue-600 mr-3" size={20} />
            <div>
              <div className="font-medium text-gray-900">Adresse email</div>
              <div className="text-sm text-gray-500">Inscription classique avec mot de passe</div>
            </div>
          </label>

          <button
            type="button"
            onClick={handleGoogleSignup}
            className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
          >
            <div className="w-5 h-5 mr-3">
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <div>
              <div className="font-medium text-gray-900">Continuer avec Google</div>
              <div className="text-sm text-gray-500">Inscription rapide et sécurisée</div>
            </div>
          </button>

          <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            authMethod === 'phone' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="authMethod"
              value="phone"
              checked={authMethod === 'phone'}
              onChange={(e) => setAuthMethod(e.target.value as 'phone')}
              className="sr-only"
            />
            <Phone className="text-blue-600 mr-3" size={20} />
            <div>
              <div className="font-medium text-gray-900">Numéro de téléphone</div>
              <div className="text-sm text-gray-500">Vérification par SMS</div>
            </div>
          </label>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <User className="inline mr-1" size={16} />
            Nom complet *
          </label>
          <input
            type="text"
            value={formData.full_name}
            onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              formErrors.full_name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Votre nom et prénom"
          />
          {formErrors.full_name && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {formErrors.full_name}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Building className="inline mr-1" size={16} />
            Nom de l'entreprise (optionnel)
          </label>
          <input
            type="text"
            value={formData.business_name}
            onChange={(e) => setFormData(prev => ({ ...prev, business_name: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Nom de votre entreprise"
          />
        </div>

        {authMethod === 'email' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="inline mr-1" size={16} />
                Adresse email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="votre@email.com"
              />
              {formErrors.email && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {formErrors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    formErrors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Minimum 8 caractères"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {formErrors.password && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {formErrors.password}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe *
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Confirmez votre mot de passe"
              />
              {formErrors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {formErrors.confirmPassword}
                </p>
              )}
            </div>
          </>
        )}

        {authMethod === 'phone' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone className="inline mr-1" size={16} />
              Numéro de téléphone *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                formErrors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="+221 XX XXX XX XX"
            />
            {formErrors.phone && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle size={14} className="mr-1" />
                {formErrors.phone}
              </p>
            )}
          </div>
        )}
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
        type="button"
        onClick={handleNext}
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors font-medium flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        <span>Continuer</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Finaliser l'inscription</h2>
        <p className="text-gray-600">Vérifiez vos informations et acceptez les conditions</p>
      </div>

      {/* Summary */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Récapitulatif</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Nom complet:</span>
            <span className="font-medium">{formData.full_name}</span>
          </div>
          {formData.business_name && (
            <div className="flex justify-between">
              <span className="text-gray-600">Entreprise:</span>
              <span className="font-medium">{formData.business_name}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">Méthode:</span>
            <span className="font-medium">
              {authMethod === 'email' ? 'Email' : authMethod === 'phone' ? 'Téléphone' : 'Google'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Contact:</span>
            <span className="font-medium">
              {authMethod === 'email' ? formData.email : authMethod === 'phone' ? formData.phone : formData.email}
            </span>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div>
        <label className="flex items-start space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.acceptTerms}
            onChange={(e) => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))}
            className={`mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded ${
              formErrors.acceptTerms ? 'border-red-500' : ''
            }`}
          />
          <div className="text-sm">
            <span className="text-gray-700">
              J'accepte les{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">
                conditions d'utilisation
              </a>{' '}
              et la{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">
                politique de confidentialité
              </a>
            </span>
          </div>
        </label>
        {formErrors.acceptTerms && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
            <AlertCircle size={14} className="mr-1" />
            {formErrors.acceptTerms}
          </p>
        )}
      </div>

      {authMethod !== 'google' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <CheckCircle className="text-blue-600 mt-0.5" size={16} />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Prochaine étape : Vérification</p>
              <p>
                Un code de vérification sera envoyé à{' '}
                <strong>
                  {authMethod === 'email' ? formData.email : formData.phone}
                </strong>{' '}
                pour activer votre compte.
              </p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 flex items-center">
            <AlertCircle size={16} className="mr-2" />
            {error}
          </p>
        </div>
      )}

      <div className="flex space-x-4">
        <button
          type="button"
          onClick={() => setCurrentStep(1)}
          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
        >
          <ArrowLeft size={16} />
          <span>Retour</span>
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors font-medium disabled:opacity-50"
        >
          {isLoading ? 'Création...' : 'Créer le compte'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            1
          </div>
          <div className={`flex-1 h-1 mx-4 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            2
          </div>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Informations</span>
          <span>Confirmation</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {currentStep === 1 ? renderStep1() : renderStep2()}
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Déjà un compte ?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Se connecter
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;