import connectDb from "@/configs/connectDb";
import User from "@/models/User";
import { getCurrentUser } from "@/utils/Auth";
import { returnFunction } from "@/utils/returnFunction";

export async function POST(req) {
  try {
    const currentUser = await getCurrentUser(req);
    if (!currentUser.success) {
      return returnFunction(false, "ابتدا لاگین کنید ", 401);
    }
    await connectDb();

    const user = await User.findById(currentUser.userId);
    if (!user) {
      return returnFunction(false, "کاربر پیدا نشد ", 404);
    }
    const courseIds = await req.json();

    user.purchasedClothes.push(...courseIds);
    user.save();
    return returnFunction(true, "خرید با موفقیت انجام شد", 200);
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
