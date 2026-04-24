export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone: string;
}

export interface ValidateCodePayload {
  code: string;
  email: string;
  type: string;
}

export const registerUser = async (payload: RegisterPayload): Promise<void> => {
  const url = `${import.meta.env.VITE_API_URL}/auth/register`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || 'Ocurrió un error en el registro de usuario.'
    );
  }
};

export const verifyAccount = async (payload: ValidateCodePayload): Promise<void> => {
  const url = `${import.meta.env.VITE_API_URL}/auth/activate`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || 'Ocurrió un error en la verificación de la cuenta.'
    );
  }
};

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
}

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  const url = `${import.meta.env.VITE_API_URL}/auth/login`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || 'Error de autenticación.'
    );
  }

  const data: AuthResponse = await response.json();
  return data;
};
