export interface ApiResponse<T> {
  success: boolean;
  data: T;
  path?: string;
  timestamp?: string;
}

export interface ProfileResponse {
  fullName: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone: string;
  addresses?: Array<{
    isDefault: boolean;
    addressLine1: string;
    addressLine2?: string;
  }>;
}

export interface UpdateProfileRequest {
  first_name: string;
  last_name: string;
  phone: string;
}

export interface UpdatePasswordRequest {
  old_password: string;
  new_password: string;
}
