import { useApiClient } from "../../../hooks/useApiClient";

export function createApiBeranda() {
    const api = useApiClient();

    return {
        statistik: () => api.get("buku/statistik/genre"),
    }
}