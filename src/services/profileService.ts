import { api } from '@/lib/api';
import type { Metrics, Profile, ProfileInput } from '@/types/profile';

export async function getProfile() {
  const response = await api.get<Profile>('/profile');
  return response.data;
}

export async function saveProfile(data: ProfileInput) {
  const response = await api.put<Profile>('/profile', data);
  return response.data;
}

export async function getMetrics() {
  const response = await api.get<Metrics>('/metrics', {
    params: { tzOffset: new Date().getTimezoneOffset() },
  });
  return response.data;
}

// Extrai a mensagem de erro devolvida pelo backend ({ error: "..." }).
export function apiErrorMessage(err: unknown, fallback: string): string {
  const message = (
    err as { response?: { data?: { error?: string } } }
  )?.response?.data?.error;
  return message ?? fallback;
}
