export type ApiResponseStatus = "success" | "error";

export interface ApiResponse {
  status: ApiResponseStatus;
  message: string;
}
