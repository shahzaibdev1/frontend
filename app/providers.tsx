"use client";

import { AuthProvider } from "react-oidc-context";
import { cognitoAuthConfig } from "./configs/cognito";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
}
