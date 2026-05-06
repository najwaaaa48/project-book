import { ShowerHead } from "lucide-react";
import { useApiClient } from "../../../hooks/useApiClient";

export function useAuthorApi() {
    const api = useApiClient();

    return {
        list: (params) => api.get("author", { params }),
        create: (payload) => api.post("author", payload),
        update: (id, payload) => api.put(`author/${id}`, payload),
        remove: (id) => api.delete(`author/${id}`),
        show: (id) => api.get(`author/${id}`),
    };
}