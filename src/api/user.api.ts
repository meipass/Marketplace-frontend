import type { LocalUser } from "@/types/localUser.type";
import type { User } from "@/types/user.type";

import { apiClient } from "./client/client.service";

export const userApi = {
  getMyProfile() {
    return apiClient.get<LocalUser>("/users/me");
  },

  get(id: number) {
    return apiClient.get<User>(`/users/${id}`);
  },
};
