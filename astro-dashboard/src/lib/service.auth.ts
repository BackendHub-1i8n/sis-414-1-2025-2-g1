import { instanceBackendAstro } from "./config";

interface LoginRequestDTO {
  email: string;
  password: string;
}

export async function loginRequest(params: LoginRequestDTO) {
  //esto llama al backend de astro que esta en la carpeta pages/api/auth/login.ts
  const response = await instanceBackendAstro.post("/api/auth/login", params);
  return response;
}
