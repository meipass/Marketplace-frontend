import type { LoginData } from "./loginData.type";

export interface RegisterData extends LoginData {
  email: string;
  username: string;
}
