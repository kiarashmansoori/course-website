import jwt from "jsonwebtoken";
import { returnFunction } from "./returnFunction";

export function adminAuth(req) {
  const accessToken = req.cookies.get("accessToken")?.value;
  if (!accessToken) {
    return returnFunction(false, "Please LOGIN", 401);
  }
  let payload;
  try {
    payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    if (payload.role !== "admin") {
      return returnFunction(false, "only admin can request to this URL.", 401);
    }
    return { isAdmin: true };
  } catch (error) {
    return returnFunction(false, "token invalied or expired", 401);
  }
}

export async function getCurrentUser(req) {
  const accessToken = req.cookies.get("accessToken")?.value;
  if (!accessToken) {
    return returnFunction(false, "Please LOGIN", 401);
  }
  let payload;
  try {
    payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);

    return { success: true, userId: payload.userId };
  } catch (error) {
    console.log(error);
    return returnFunction(false, "SERVER ERROR", 500);
  }
}
