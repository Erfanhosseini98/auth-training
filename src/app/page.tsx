// src/app/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/auth/context/auth-context";

export default function HomePage() {
  const { status } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      console.log("User is authenticated, redirecting to dashboard");
      router.replace("/dashboard");
    } else if (status === "unauthenticated") {
      console.log("User is unauthenticated, redirecting to login");
      router.replace("/login");
    }
  }, [status, router]);

  return (
    <main style={{ maxWidth: 400, margin: "4rem auto", fontFamily: "system-ui" }}>
      <h1>Auth Training App</h1>
      <p>Checking your session...</p>
    </main>
  );
}
