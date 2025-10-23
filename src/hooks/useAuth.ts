import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User, AuthState, SignupData, LoginData, OTPData, PasswordResetData } from '../types/auth';

interface AuthContextType extends AuthState {
  signup: (data: SignupData) => Promise<{ success: boolean; message: string; requiresOTP?: boolean }>;
  login: (data: LoginData) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  verifyOTP: (data: OTPData) => Promise<{ success: boolean; message: string }>;
  resendOTP: (contact: string, type: string) => Promise<{ success: boolean; message: string }>;
  requestPasswordReset: (contact: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (data: PasswordResetData) => Promise<{ success: boolean; message: string }>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          // Simulate API call to verify token
          const user = JSON.parse(localStorage.getItem('user') || 'null');
          if (user) {
            setState(prev => ({
              ...prev,
              user,
              isAuthenticated: true,
              isLoading: false,
            }));
            return;
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
      setState(prev => ({ ...prev, isLoading: false }));
    };

    checkAuth();
  }, []);

  const signup = async (data: SignupData): Promise<{ success: boolean; message: string; requiresOTP?: boolean }> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const userExists = existingUsers.some((u: User) => 
        u.email === data.email || u.phone === data.phone
      );

      if (userExists) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Un compte existe déjà avec ces informations' }));
        return { success: false, message: 'Un compte existe déjà avec ces informations' };
      }

      // Create user
      const newUser: User = {
        id: Date.now().toString(),
        email: data.email || '',
        phone: data.phone,
        full_name: data.full_name,
        business_name: data.business_name,
        auth_method: data.auth_method,
        email_verified: data.auth_method === 'google',
        phone_verified: false,
        is_active: data.auth_method === 'google',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Save user
      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));

      if (data.auth_method === 'google') {
        // Google OAuth - no OTP needed
        localStorage.setItem('auth_token', 'demo_token_' + newUser.id);
        localStorage.setItem('user', JSON.stringify(newUser));
        setState(prev => ({
          ...prev,
          user: newUser,
          isAuthenticated: true,
          isLoading: false,
        }));
        return { success: true, message: 'Compte créé avec succès' };
      } else {
        // Email or phone - requires OTP
        const contact = data.auth_method === 'email' ? data.email! : data.phone!;
        await generateOTP(contact, data.auth_method === 'email' ? 'email_verification' : 'phone_verification');
        
        setState(prev => ({ ...prev, isLoading: false }));
        return { 
          success: true, 
          message: `Code de vérification envoyé à ${contact}`, 
          requiresOTP: true 
        };
      }
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false, error: 'Erreur lors de la création du compte' }));
      return { success: false, message: 'Erreur lors de la création du compte' };
    }
  };

  const login = async (data: LoginData): Promise<{ success: boolean; message: string }> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: User) => 
        (u.email === data.identifier || u.phone === data.identifier) && u.is_active
      );

      if (!user) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Identifiants incorrects' }));
        return { success: false, message: 'Identifiants incorrects' };
      }

      if (!user.email_verified && !user.phone_verified) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Compte non vérifié' }));
        return { success: false, message: 'Veuillez vérifier votre compte avant de vous connecter' };
      }

      localStorage.setItem('auth_token', 'demo_token_' + user.id);
      localStorage.setItem('user', JSON.stringify(user));

      setState(prev => ({
        ...prev,
        user,
        isAuthenticated: true,
        isLoading: false,
      }));

      return { success: true, message: 'Connexion réussie' };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false, error: 'Erreur de connexion' }));
      return { success: false, message: 'Erreur de connexion' };
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  };

  const generateOTP = async (contact: string, type: string) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpData = {
      id: Date.now().toString(),
      contact,
      otp_code: otp,
      otp_type: type,
      attempts: 0,
      max_attempts: 5,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
      created_at: new Date().toISOString(),
    };

    const otps = JSON.parse(localStorage.getItem('otps') || '[]');
    otps.push(otpData);
    localStorage.setItem('otps', JSON.stringify(otps));

    // Simulate sending OTP
    console.log(`OTP envoyé à ${contact}: ${otp}`);
  };

  const verifyOTP = async (data: OTPData): Promise<{ success: boolean; message: string }> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const otps = JSON.parse(localStorage.getItem('otps') || '[]');
      const otpIndex = otps.findIndex((otp: any) => 
        otp.contact === data.contact && 
        otp.otp_type === data.otp_type &&
        !otp.verified_at &&
        new Date(otp.expires_at) > new Date()
      );

      if (otpIndex === -1) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Code expiré ou invalide' }));
        return { success: false, message: 'Code expiré ou invalide' };
      }

      const otp = otps[otpIndex];
      
      if (otp.attempts >= otp.max_attempts) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Trop de tentatives' }));
        return { success: false, message: 'Trop de tentatives. Demandez un nouveau code.' };
      }

      if (otp.otp_code !== data.otp_code) {
        otp.attempts += 1;
        otps[otpIndex] = otp;
        localStorage.setItem('otps', JSON.stringify(otps));
        
        const remaining = otp.max_attempts - otp.attempts;
        setState(prev => ({ ...prev, isLoading: false, error: `Code incorrect. ${remaining} tentative(s) restante(s)` }));
        return { success: false, message: `Code incorrect. ${remaining} tentative(s) restante(s)` };
      }

      // Mark OTP as verified
      otp.verified_at = new Date().toISOString();
      otps[otpIndex] = otp;
      localStorage.setItem('otps', JSON.stringify(otps));

      // Update user verification status
      if (data.otp_type === 'email_verification' || data.otp_type === 'phone_verification') {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex((u: User) => 
          u.email === data.contact || u.phone === data.contact
        );

        if (userIndex !== -1) {
          const user = users[userIndex];
          if (data.otp_type === 'email_verification') {
            user.email_verified = true;
          } else {
            user.phone_verified = true;
          }
          user.is_active = true;
          users[userIndex] = user;
          localStorage.setItem('users', JSON.stringify(users));

          // Auto-login after verification
          localStorage.setItem('auth_token', 'demo_token_' + user.id);
          localStorage.setItem('user', JSON.stringify(user));

          setState(prev => ({
            ...prev,
            user,
            isAuthenticated: true,
            isLoading: false,
          }));
        }
      }

      setState(prev => ({ ...prev, isLoading: false }));
      return { success: true, message: 'Vérification réussie' };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false, error: 'Erreur de vérification' }));
      return { success: false, message: 'Erreur de vérification' };
    }
  };

  const resendOTP = async (contact: string, type: string): Promise<{ success: boolean; message: string }> => {
    try {
      await generateOTP(contact, type);
      return { success: true, message: 'Nouveau code envoyé' };
    } catch (error) {
      return { success: false, message: 'Erreur lors de l\'envoi du code' };
    }
  };

  const requestPasswordReset = async (contact: string): Promise<{ success: boolean; message: string }> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: User) => u.email === contact || u.phone === contact);

      if (!user) {
        setState(prev => ({ ...prev, isLoading: false, error: 'Aucun compte trouvé avec ces informations' }));
        return { success: false, message: 'Aucun compte trouvé avec ces informations' };
      }

      await generateOTP(contact, 'password_reset');
      setState(prev => ({ ...prev, isLoading: false }));
      return { success: true, message: 'Code de réinitialisation envoyé' };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false, error: 'Erreur lors de la demande' }));
      return { success: false, message: 'Erreur lors de la demande' };
    }
  };

  const resetPassword = async (data: PasswordResetData): Promise<{ success: boolean; message: string }> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // First verify OTP
      const otpResult = await verifyOTP({
        contact: data.contact,
        otp_code: data.otp_code,
        otp_type: 'password_reset'
      });

      if (!otpResult.success) {
        return otpResult;
      }

      // Update password (in real app, hash the password)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: User) => u.email === data.contact || u.phone === data.contact);
      
      if (userIndex !== -1) {
        users[userIndex].updated_at = new Date().toISOString();
        localStorage.setItem('users', JSON.stringify(users));
      }

      setState(prev => ({ ...prev, isLoading: false }));
      return { success: true, message: 'Mot de passe réinitialisé avec succès' };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false, error: 'Erreur lors de la réinitialisation' }));
      return { success: false, message: 'Erreur lors de la réinitialisation' };
    }
  };

  const clearError = () => {
    setState(prev => ({ ...prev, error: null }));
  };

  const value: AuthContextType = {
    ...state,
    signup,
    login,
    logout,
    verifyOTP,
    resendOTP,
    requestPasswordReset,
    resetPassword,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};