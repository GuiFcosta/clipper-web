import apiClient from "./apiClient";

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  isSuccess: boolean;
  message: string;
  token?: string;
}

export const login = async (data: LoginDto): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/login', data);
  
  if (response.data.isSuccess && response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  
  return response.data;
};
