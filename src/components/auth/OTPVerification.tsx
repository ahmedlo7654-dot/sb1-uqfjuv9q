import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, AlertCircle, RefreshCw, ArrowLeft, Clock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface OTPVerificationProps {
  contact: string;
  type: 'email_verification' | 'phone_verification' | 'password_reset';
  onSuccess: () => void;
  onBack: () => void;
  title?: string;
  description?: string;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({
  contact,
  type,
  onSuccess,
  onBack,
  title,
  description
}) => {
  const { verifyOTP, resendOTP, isLoading, error, clearError } = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [canResend, setCanResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all fields are filled
    if (newOtp.every(digit => digit !== '') && newOtp.join('').length === 6) {
      handleSubmit(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    
    setOtp(newOtp);
    
    if (pastedData.length === 6) {
      handleSubmit(pastedData);
    }
  };

  const handleSubmit = async (otpCode?: string) => {
    clearError();
    const code = otpCode || otp.join('');
    
    if (code.length !== 6) {
      return;
    }

    const result = await verifyOTP({
      contact,
      otp_code: code,
      otp_type: type,
    });

    if (result.success) {
      onSuccess();
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    clearError();
    
    const result = await resendOTP(contact, type);
    
    if (result.success) {
      setTimeLeft(600);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
    
    setResendLoading(false);
  };

  const getTypeLabel = () => {
    switch (type) {
      case 'email_verification':
        return 'email';
      case 'phone_verification':
        return 'SMS';
      case 'password_reset':
        return contact.includes('@') ? 'email' : 'SMS';
      default:
        return 'message';
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-blue-600" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {title || 'Vérification du code'}
        </h2>
        <p className="text-gray-600">
          {description || `Nous avons envoyé un code de vérification par ${getTypeLabel()} à`}
        </p>
        <p className="font-medium text-gray-900 mt-1">{contact}</p>
      </div>

      <div className="space-y-6">
        {/* OTP Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
            Entrez le code à 6 chiffres
          </label>
          <div className="flex justify-center space-x-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                autoFocus={index === 0}
              />
            ))}
          </div>
        </div>

        {/* Timer */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Clock size={16} />
            <span>
              {timeLeft > 0 ? `Code valide pendant ${formatTime(timeLeft)}` : 'Code expiré'}
            </span>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 flex items-center text-sm">
              <AlertCircle size={16} className="mr-2" />
              {error}
            </p>
          </div>
        )}

        {/* Resend */}
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-3">
            Vous n'avez pas reçu le code ?
          </p>
          <button
            type="button"
            onClick={handleResend}
            disabled={!canResend || resendLoading}
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            {resendLoading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            ) : (
              <RefreshCw size={16} />
            )}
            <span>
              {resendLoading ? 'Envoi...' : canResend ? 'Renvoyer le code' : `Renvoyer dans ${formatTime(timeLeft)}`}
            </span>
          </button>
        </div>

        {/* Manual Submit */}
        <button
          type="button"
          onClick={() => handleSubmit()}
          disabled={isLoading || otp.join('').length !== 6}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Vérification...</span>
            </div>
          ) : (
            'Vérifier le code'
          )}
        </button>

        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-800 py-2"
        >
          <ArrowLeft size={16} />
          <span>Retour</span>
        </button>
      </div>

      {/* Help */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Besoin d'aide ?</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Vérifiez vos spams/courriers indésirables</li>
          <li>• Assurez-vous que votre {getTypeLabel()} est correct</li>
          <li>• Le code expire après 10 minutes</li>
          <li>• Contactez le support si le problème persiste</li>
        </ul>
      </div>
    </div>
  );
};

export default OTPVerification;