import { createAuthClient } from "better-auth/client";
import { inferAdditionalFields } from "better-auth/client/plugins";

const getAuthBaseUrl = () => {
  const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL + "/api";
  const backendBase = apiUrl.replace(/\/api\/?$/, "");
  return new URL("/api/auth", backendBase).toString();
};

export const authClient = createAuthClient({
  baseURL: getAuthBaseUrl(),
  plugins: [
    inferAdditionalFields(),
  ],
});