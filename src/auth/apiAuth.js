import { useApiClient } from "../hooks/useApiClient";

export function createApiAuth(api) {
  return {
    login: (payload) => api.post("auth/login", payload),
    register: (payload) => api.post("auth/register", payload),
    logout: () => api.post("auth/logout"),
  };
}

export function useApiAuth() {
  const api = useApiClient();
  return createApiAuth(api);
}
