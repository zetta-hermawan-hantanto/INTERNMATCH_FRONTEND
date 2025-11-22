import axios, { AxiosError } from 'axios';

type AuthStatus = 'success' | 'failed';

export interface AuthApiResponse<T = unknown> {
  status: AuthStatus;
  message: string;
  data: T | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

type ApiErrorPayload = Partial<Pick<AuthApiResponse, 'status' | 'message'>>;

const rawApiUrl = import.meta.env.VITE_API_URL ?? import.meta.env.API_URL ?? '';
const baseURL = rawApiUrl.replace(/\/+$/, '');

const authClient = axios.create({
  baseURL: baseURL || undefined,
  headers: { 'Content-Type': 'application/json' },
});

export const authService = {
  login: async <T = unknown>(payload: LoginPayload) => {
    if (!baseURL) {
      throw new Error('API_URL environment variable is not set');
    }
    const { data } = await authClient.post<AuthApiResponse<T>>('/users/login', payload);
    return data;
  },

  register: async <T = unknown>(payload: RegisterPayload) => {
    if (!baseURL) {
      throw new Error('API_URL environment variable is not set');
    }
    const { data } = await authClient.post<AuthApiResponse<T>>('/users/register', payload);
    return data;
  },
};

export const extractAuthErrorMessage = (error: unknown, fallback = 'Something went wrong'): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorPayload>;
    return axiosError.response?.data?.message ?? axiosError.message ?? fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
