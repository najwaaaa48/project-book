import { useApiClient } from "../../../hooks/useApiClient";

export function useBookApi() {
    const api = useApiClient();

    return {
        list: (params) => api.get("buku", { params }),
        create: (payload) => api.post("buku", payload),
        update: (id, payload) => api.put(`buku/${id}`, payload),
        remove: (id) => api.delete(`buku/${id}`),
        show: (id) => api.get(`buku/${id}`),
    };
}
