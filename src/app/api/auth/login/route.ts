import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = "access-secret";
const REFRESH_SECRET = "refresh-secret";

export async function POST(req: Request) {
	const { email, password } = await req.json();

	// Fake validation for training
	if (email !== "test@example.com" || password !== "password123") {
		return NextResponse.json(
			{ error: "Invalid credentials" },
			{ status: 401 }
		);
	}

	// Generate tokens
	const accessToken = jwt.sign({ email }, ACCESS_SECRET, {
		expiresIn: "15m",
	});

	const refreshToken = jwt.sign({ email }, REFRESH_SECRET, {
		expiresIn: "7d",
	});

	const response = NextResponse.json({ success: true });

	// Set cookies
	response.cookies.set("access_token", accessToken, {
		httpOnly: true,
		secure: true,
		sameSite: "strict",
		path: "/",
	});

	response.cookies.set("refresh_token", refreshToken, {
		httpOnly: true,
		secure: true,
		sameSite: "strict",
		path: "/api/auth", // only used for refreshing
	});

	return response;
}
