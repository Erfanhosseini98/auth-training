import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = "access-secret";

export async function GET(req: Request) {
	const accessToken = req.headers
		.get("cookie")
		?.match(/access_token=([^;]+)/)?.[1];

	if (!accessToken) {
		return NextResponse.json({ user: null }, { status: 401 });
	}

	try {
		const user = jwt.verify(accessToken, ACCESS_SECRET);
		return NextResponse.json({ user });
	} catch (error) {
		return NextResponse.json({ user: null }, { status: 401 });
	}
}
