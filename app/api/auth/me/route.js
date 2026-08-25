import connectDb from "@/configs/connectDb";
import jwt from "jsonwebtoken";
import User from "@/models/User";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          message: "please Login",
        },
        { status: 401 },
      );
    }

    let payload;
    try {
      payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    } catch (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Token Expired or Invalid",
        },
        { status: 401 },
      );
    }

    const user = await User.findById(payload.userId)
      .select("name phone email role createAt purchasedClothes")
      //   .populate("purchasedClothes", "title slug thumbnail")
      .lean();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "user not found",
        },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, user });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 },
    );
  }
}
