import { ApiClient } from "@api/client/client.class.ts";

export const apiClient = new ApiClient(import.meta.env.VITE_API_URL)