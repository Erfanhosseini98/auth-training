import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = "access-secret";

export async function GET(request: Request) {
	const accessToken = request.headers
		.get("cookie")
		?.match(/accessToken=([^;]+)/)?.[1];

	if (!accessToken) {
		return NextResponse.json({ error: null }, { status: 401 });
	}

	try {
		const user = jwt.verify(accessToken, ACCESS_SECRET);
		return NextResponse.json({ user });
	} catch (error) {
		return NextResponse.json({ error: null }, { status: 401 });
	}
}
