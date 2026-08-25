import mongoose from "mongoose";

export default async function connectDb() {
  try {
    if (mongoose.connection.readyState === 1) return;
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connect db succesfuly ✅");
  } catch (error) {
    console.log(error);
  }
}
