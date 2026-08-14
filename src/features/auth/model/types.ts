export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirm_password: string;
  phone: string;
}

export interface ValidateCodePayload {
  code: string;
  email: string;
  type: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    access_token: string;
    refresh_token?: string;
    role: string;
  };
  path: string;
  timestamp: string;
}

export interface LoginFormData {
  email: string;
  password?: string;
}

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword?: string;
  terms: boolean;
}

export interface GenerateCodePayload {
  email: string;
  type: string;
}

export interface RequestPasswordRecoveryPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  new_password: string;
  confirm_new_password: string;
}
