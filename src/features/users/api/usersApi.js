import { useApiClient } from "../../../hooks/useApiClient";

export function useUsersApi() {
  const api = useApiClient();

  return {
    list: (params) => api.get("users", { params }),
    remove: (id) => api.delete(`users/${id}`),
  };
}
