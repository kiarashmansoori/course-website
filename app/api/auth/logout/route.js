import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDb from "@/configs/connectDb";
import User from "@/models/User";
import { NextResponse } from "next/server";
export async function POST(params) {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refreshToken")?.value;

    let userId = null;
    if (refreshToken) {
      try {
        const payload = jwt.verify(
          refreshToken,
          process.env.REFRESH_TOKEN_SECRE,
        );
        userId = payload.userId;
      } catch (error) {
        console.log("refresh token invalid", error.message);
      }
    }

    if (userId) {
      await connectDb().catch(() => {});

      await User.findByIdAndUpdate(userId, {
        $unset: { refreshToken: "" },
      }).catch((err) => console.log("faild unest in Db", err.message));
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "loaOut successfuly",
      },
      { status: 200 },
    );

    const cookieOption = {
      httpOnly: true,
      path: "/",
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    };
    response.cookies.delete("accessToken", cookieOption);
    response.cookies.delete("refreshToken", cookieOption);
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "server Eroor",
      },
      { status: 500 },
    );
  }
}
