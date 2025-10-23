import React, { useState } from 'react';
import { X } from 'lucide-react';
import SignupForm from './SignupForm';
import LoginForm from './LoginForm';
import OTPVerification from './OTPVerification';
import ForgotPasswordForm from './ForgotPasswordForm';
import ResetPasswordForm from './ResetPasswordForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [currentView, setCurrentView] = useState<'login' | 'signup' | 'otp' | 'forgot' | 'reset'>(initialMode);
  const [otpData, setOtpData] = useState<{
    contact: string;
    type: 'email_verification' | 'phone_verification' | 'password_reset';
    otpCode?: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSuccess = () => {
    onClose();
    // Redirect to vendor dashboard or refresh page
    window.location.reload();
  };

  const handleOTPSuccess = () => {
    if (otpData?.type === 'password_reset') {
      // For password reset, we need the OTP code for the next step
      // In a real app, you'd get this from the OTP verification response
      setCurrentView('reset');
    } else {
      // For email/phone verification, redirect to dashboard
      handleSuccess();
    }
  };

  const handleSignupSuccess = (contact: string, type: 'email_verification' | 'phone_verification') => {
    setOtpData({ contact, type });
    setCurrentView('otp');
  };

  const handleForgotPasswordSuccess = (contact: string) => {
    setOtpData({ contact, type: 'password_reset' });
    setCurrentView('otp');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'signup':
        return (
          <SignupForm
            onSuccess={() => {
              // This will be called with OTP data if needed
              const lastUser = JSON.parse(localStorage.getItem('users') || '[]').slice(-1)[0];
              if (lastUser && !lastUser.is_active) {
                const contact = lastUser.email || lastUser.phone;
                const type = lastUser.auth_method === 'email' ? 'email_verification' : 'phone_verification';
                handleSignupSuccess(contact, type);
              } else {
                handleSuccess();
              }
            }}
            onSwitchToLogin={() => setCurrentView('login')}
          />
        );
      
      case 'otp':
        return otpData ? (
          <OTPVerification
            contact={otpData.contact}
            type={otpData.type}
            onSuccess={handleOTPSuccess}
            onBack={() => {
              if (otpData.type === 'password_reset') {
                setCurrentView('forgot');
              } else {
                setCurrentView('signup');
              }
            }}
          />
        ) : null;
      
      case 'forgot':
        return (
          <ForgotPasswordForm
            onSuccess={handleForgotPasswordSuccess}
            onBack={() => setCurrentView('login')}
          />
        );
      
      case 'reset':
        return otpData ? (
          <ResetPasswordForm
            contact={otpData.contact}
            otpCode={otpData.otpCode || '123456'} // In real app, get from OTP verification
            onSuccess={handleSuccess}
          />
        ) : null;
      
      default:
        return (
          <LoginForm
            onSuccess={handleSuccess}
            onSwitchToSignup={() => setCurrentView('signup')}
            onForgotPassword={() => setCurrentView('forgot')}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="text-2xl font-bold text-blue-600">
            ArchiMarket
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;