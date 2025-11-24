import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = "access-secret";
const REFRESH_SECRET = "refresh-secret";

export async function POST(req: Request) {
	const refreshToken = req.headers
		.get("cookie")
		?.match(/refresh_token=([^;]+)/)?.[1];

	if (!refreshToken) {
		return NextResponse.json(
			{ error: "No refresh token" },
			{ status: 401 }
		);
	}

	try {
		const decoded = jwt.verify(
			refreshToken,
			REFRESH_SECRET
		) as jwt.JwtPayload;

		// create new access token
		const newAccessToken = jwt.sign(
			{ email: decoded.email },
			ACCESS_SECRET,
			{ expiresIn: "15m" }
		);

		const response = NextResponse.json({ success: true });

		response.cookies.set("access_token", newAccessToken, {
			httpOnly: true,
			secure: true,
			sameSite: "strict",
			path: "/",
		});

		return response;
	} catch (e) {
		return NextResponse.json(
			{ error: "Invalid refresh token" },
			{ status: 401 }
		);
	}
}
