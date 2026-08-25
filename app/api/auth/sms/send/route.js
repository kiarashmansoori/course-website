import connectDb from "@/configs/connectDb";
import User from "@/models/User";
import { NextResponse } from "next/server";
const validatePhone = (phone) => /^09\d{9}$/.test(phone);

export async function POST(req) {
  try {
    const { phone } = await req.json();

    //validation phone
    if (!phone) {
      return NextResponse.json(
        {
          success: false,
          message: "phone Number is required",
        },
        { status: 400 },
      );
    }

    if (!validatePhone(phone)) {
      return NextResponse.json(
        {
          success: false,
          message: "invalid phone number format",
        },
        { status: 400 },
      );
    }

    await connectDb();
    const user = await User.findOne({ phone });
    // جلوگیری از اسپم
    if (user && user.otp.expiresAt > new Date()) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP aleardy send. Please wait before requesting again",
        },
        { status: 400 },
      );
    }
    // create otp
    const expiresAt = new Date().getTime() + 120 * 1000;
    const response = await fetch(process.env.MELIPAYAMKAPI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: phone,
      }),
    });
    const data = await response.json();
    if (response.status == 200) {
      if (user) {
        user.otp.code = data.code;
        user.otp.expiresAt = new Date(expiresAt);
        await user.save();
      } else {
        await User.create({
          phone,
          otp: { code: data.code, expiresAt: new Date(expiresAt) },
        });
      }
      return NextResponse.json(
        {
          success: true,
          message: "otp send successfuly",
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Faild to send OTP",
        },
        { status: 500 },
      );
    }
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

//http://localhost:3001/api/auth/sms/send
