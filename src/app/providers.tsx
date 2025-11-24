// src/app/providers.tsx
"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/auth/context/auth-context";

export function Providers({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
