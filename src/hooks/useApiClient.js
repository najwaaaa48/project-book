import client from "../api/client";

export function useApiClient() {
  return {
    get: (url, config) => client.get(url, config),
    post: (url, data, config) => client.post(url, data, config),
    put: (url, data, config) => client.put(url, data, config),
    patch: (url, data, config) => client.patch(url, data, config),
    delete: (url, config) => client.delete(url, config),
  };
}