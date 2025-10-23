export interface User {
  id: string;
  email: string;
  phone?: string;
  full_name: string;
  business_name?: string;
  auth_method: 'email' | 'google' | 'phone';
  email_verified: boolean;
  phone_verified: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OTPVerification {
  id: string;
  user_id?: string;
  otp_code: string;
  otp_type: 'email_verification' | 'phone_verification' | 'password_reset';
  contact: string;
  attempts: number;
  max_attempts: number;
  expires_at: string;
  verified_at?: string;
  created_at: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface SignupData {
  full_name: string;
  business_name?: string;
  email?: string;
  phone?: string;
  password?: string;
  auth_method: 'email' | 'google' | 'phone';
}

export interface LoginData {
  identifier: string; // email or phone
  password: string;
}

export interface OTPData {
  contact: string;
  otp_code: string;
  otp_type: 'email_verification' | 'phone_verification' | 'password_reset';
}

export interface PasswordResetData {
  contact: string;
  otp_code: string;
  new_password: string;
}