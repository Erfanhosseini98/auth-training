// src/auth/api/auth-api.ts

export interface User {
  email: string;
}

async function handleResponse(res: Response) {
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.error || "Request failed";
    throw new Error(message);
  }

  return data;
}

// Login: send email/password → backend sets cookies → then we fetch /me
export async function login(email: string, password: string): Promise<User> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // ⬅ important: send/receive cookies
    body: JSON.stringify({ email, password }),
  });

  await handleResponse(res);
  //console if success
  console.log("Login successful");
  // After login, get current user
  return getMe();
}

// Get current user from token in cookies
export async function getMe(): Promise<User> {
  const res = await fetch("/api/auth/me", {
    method: "GET",
    credentials: "include",
  });

  const data = await handleResponse(res);
  return data.user as User;
}

// Logout: clear cookies
export async function logout(): Promise<void> {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  await handleResponse(res);
}
