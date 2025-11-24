// src/auth/context/auth-context.tsx
"use client";

import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from "react";
import {
	login as loginApi,
	logout as logoutApi,
	getMe,
	type User,
} from "../api/auth-api";

type AuthStatus = "idle" | "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
	user: User | null;
	status: AuthStatus;
	login: (email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [status, setStatus] = useState<AuthStatus>("loading");

	// On first load, check if the user is already logged in (cookies)
	useEffect(() => {
		const init = async () => {
			try {
				const me = await getMe();
				setUser(me);
				setStatus("authenticated");
			} catch {
				setUser(null);
				setStatus("unauthenticated");
			}
		};

		void init();
	}, []);

	const login = async (email: string, password: string) => {
		setStatus("loading");
		try {
			const me = await loginApi(email, password);
			setUser(me);
			setStatus("authenticated");
		} catch (error) {
			setUser(null);
			setStatus("unauthenticated");
			throw error;
		}
	};

	const logout = async () => {
		setStatus("loading");
		await logoutApi();
		setUser(null);
		setStatus("unauthenticated");
	};

	return (
		<AuthContext.Provider value={{ user, status, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth(): AuthContextValue {
	const ctx = useContext(AuthContext);
	if (!ctx) {
		throw new Error("useAuth must be used inside <AuthProvider>");
	}
	return ctx;
}
