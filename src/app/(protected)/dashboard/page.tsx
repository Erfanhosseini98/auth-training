// src/app/(protected)/dashboard/page.tsx
"use client";

import { useAuth } from "@/auth/context/auth-context";
import React from "react";

export default function DashboardPage() {
  const { user, logout, status } = useAuth();
  const [countdown, setCountdown] = React.useState(3);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            window.location.href = '/login';
            return 0;
          }
          return prev - 1;
        });
      }, 300);

      return () => clearInterval(timer);
    }
  }, [status]);

  if (status === "loading") {
    return <main>Loading...</main>;
  }

  if (status === "unauthenticated") {
    return (
      <main>
        <p>Not authenticated. Redirecting to login in {countdown} seconds...</p>
      </main>
    );
  }


  return (
    <main style={{ maxWidth: 600, margin: "4rem auto", fontFamily: "system-ui" }}>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.email}</p>
      <button onClick={() => logout()}>Logout</button>
    </main>
  );
}
