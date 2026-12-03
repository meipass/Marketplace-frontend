import type { RegisterData } from "@/types/registerData.type";
import type { LoginData } from "@/types/loginData.type";
import type { ApiResponse } from "@/types/apiResponse.type";

import { apiClient } from "./client/client.service";

export const authApi = {
  login(data: LoginData) {
    return apiClient.post<ApiResponse>(`/auth/login/`, data);
  },

  register(data: RegisterData) {
    return apiClient.post<ApiResponse>(`/auth/register/`, data);
  },
};
