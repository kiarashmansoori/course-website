import connectDb from "@/configs/connectDb";
import User from "@/models/User";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(req) {
  const cookieStore = await cookies();
  try {
    const refreshToken = cookieStore.get("refreshToken")?.value;
    if (!refreshToken) {
      return NextResponse.json(
        { success: false, message: "refresh token not provide" },
        { status: 401 },
      );
    }
    //refresh token validation//
    let payload;
    try {
      payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (error) {
      cookieStore.delete("refreshToken", { path: "/" });
      cookieStore.delete("accessToken", { path: "/" });
      return NextResponse.json(
        { success: false, message: "refresh token not provide" },
        { status: 401 },
      );
    }

    await connectDb();
    const user = await User.findById(payload.userId);
    if (!user) {
      const notFoundResponse = NextResponse.json(
        { success: false, message: "user not found" },
        { status: 404 },
      );
      notFoundResponse.cookies.delete("accessToken", { path: "/" });
      notFoundResponse.cookies.delete("refreshToken", { path: "/" });
      return notFoundResponse;
    }

    //// generate new token
    const newAccessToken = jwt.sign(
      {
        userId: user._id.toString(),
        phone: user.phone,
        role: user.role,
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" },
    );

    const response = NextResponse.json({
      success: true,
      message: "accessToken refreshed",
      user: {
        userId: user._id.toString(),
        phone: user.phone,
        role: user.role,
      },
    });

    response.cookies.set("accessToken", newAccessToken, {
      httpOnly: true,
      path: "/",
      maxAge: 15 * 60,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });
    return response;
  } catch (error) {
    cookieStore.delete("refreshToken", { path: "/" });
    cookieStore.delete("accessToken", { path: "/" });
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 },
    );
  }
}
