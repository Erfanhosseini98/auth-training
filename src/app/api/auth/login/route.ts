import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = "access-secret";
const REFRESH_SECRET = "refresh-secret";

export async function POST(req: Request) {
	const { email, password } = await req.json();

	//Fake user validation
	if (email !== "test@example.com" || password !== "password") {
		return NextResponse.json(
			{ message: "Invalid credentials" },
			{ status: 401 }
		);
	}

	const accessToken = jwt.sign({ email }, ACCESS_SECRET, {
		expiresIn: "15m",
	});

	const refreshToken = jwt.sign({ email }, REFRESH_SECRET, {
		expiresIn: "7d",
	});

	const response = NextResponse.json({ success: true });

	response.cookies.set("accessToken", accessToken, {
		httpOnly: true,
		secure: true,
		sameSite: "strict",
		path: "/",
	});

    response.cookies.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
    });

    return response;
}
