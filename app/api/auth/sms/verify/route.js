import connectDb from "@/configs/connectDb";
import jwt from "jsonwebtoken";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    const { phone, otpCode } = await req.json();
    if (!phone || !otpCode) {
      return NextResponse.json(
        {
          success: false,
          message: "phone number and otpCode required",
        },
        { status: 400 },
      );
    }
    await connectDb();
    const user = await User.findOne({ phone }).select(
      "name phone email role purchasedClothes otp ",
    );
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "user Not found",
        },
        { status: 404 },
      );
    }
    const { otp } = user;
    if (!otp || otp.code != otpCode) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid otp code",
        },
        { status: 401 },
      );
    }
    const currentTime = new Date().getTime();
    if (otp.expiresAt < currentTime) {
      user.otp = null;
      await user.save();
      return NextResponse.json(
        {
          success: false,
          message: "otp code expired",
        },
        { status: 410 },
      );
    }
    const accessPayload = {
      userId: user._id.toString(),
      phone: user.phone,
      role: user.role,
    };

    const accessToken = jwt.sign(
      accessPayload,
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1day" },
    );
    const refreshToken = jwt.sign(
      accessPayload,
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "7day" },
    );

    user.refreshToken = refreshToken;
    user.otp = null;
    user.isVerified = true;
    user.lastLoginAt = new Date();
    await user.save();
    const cookieStore = await cookies();
    cookieStore.set("accessToken", accessToken, {
      httpOnly: true,
      path: "/",
      maxAge: 15 * 60,
      sameSite: "strict",
      // secure: process.env.NODE_ENV === "production",
    });
    cookieStore.set("refreshToken", refreshToken, {
      httpOnly: true,
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
      sameSite: "strict",
      // secure: process.env.NODE_ENV === "production",
    });

    return NextResponse.json(
      {
        success: true,
        message: "OTP code is accepted",
        redirectTo: user.role == "admin" ? "/admin/dashboard" : "/profile",
        user: {
          id: user._id.toString(),
          phone: user.phone,
          name: user.name || "",
          role: user.role,
          purchasedClothes: user.purchasedClothes || [],
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("orror sending otp", error);
    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 },
    );
  }
}

//http://localhost:3001/api/auth/sms/verify
