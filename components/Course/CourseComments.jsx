"use client";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Textarea } from "../ui/textarea";
import UserComment from "./UserComment";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function CourseComments({ comments = [], slug }) {
  const [textComments, setSetComments] = useState({ text: "" });
  async function handleSubmiteComment() {
    try {
      const { data } = await axios.post(
        `/api/courses/${slug}/comment`,
        textComments,
      );

      if (data.success) {
        setSetComments({ text: "" });
        toast.success("کامنت با موفقیت ثبت شد");
      }
    } catch (error) {
      toast.error("خطای سرور بعدا تلاش کنید");
      console.log(error);
    }
  }
  const { user } = useAuth();

  const comment = comments.filter((comment) => !comment.parentComment);
  const numComments = comment?.length || 0;

  return (
    <div className="mx-auto max-w-7xl px-8 pt-8 shadow-md mt-28 rounded-lg pb-10 shadow-stone-400">
      <div className="flex items-center gap-5">
        <h1 className="lg:text-2xl text-lg font-[Vazir]">
          نظرات کاربران <span>({numComments})</span>
        </h1>
        {user && (
          <Dialog>
            <DialogTrigger>
              <span className="bg-stone-700 cursor-pointer lg:text-md text-sm rounded-xl text-stone-200 py-1.5 px-4">
                + نوشتن نظر
              </span>
            </DialogTrigger>

            <DialogContent className=" lg:max-w-2xl ">
              <DialogHeader className="py-3 border-b border-stone-300">
                <DialogTitle className="lg:text-3xl text-xl font-[Vazir]">
                  نوشتن نظر برای: دوره اموزش
                </DialogTitle>
              </DialogHeader>

              <Textarea
                value={textComments.text}
                onChange={(e) => setSetComments({ text: e.target.value })}
                placeholder="نظر شما درباره این دوره چیست؟ حداقل ۲۰ کاراکتر..."
                className="pb-50 lg:placeholder:text-lg"
              />

              <DialogFooter>
                <DialogClose className="text-lg cursor-pointer bg-stone-500 px-5 rounded-lg text-stone-50 py-2">
                  لغو
                </DialogClose>
                <DialogClose
                  className="text-lg cursor-pointer bg-stone-900 px-5 py-2 rounded-lg text-stone-50"
                  onClick={() => handleSubmiteComment()}
                >
                  ثبت نظر
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
      <div className="py-4">
        {comments.length === 0 ? (
          <p className="text-center py-20 lg:text-xl text-stone-500 ">
            هنوز نظری برای این دوره ثبت نشده است...
          </p>
        ) : (
          comment.map((comment) => (
            <UserComment key={comment._id} comments={comment} />
          ))
        )}
      </div>

      {!user && (
        <div className="border-3 border-dotted border-violet-400 bg-violet-50 py-9 rounded-xl">
          <p className="text-center lg:text-xl">
            برای نوشتن نظر باید
            <Link className=" underline text-violet-500" href="/auth">
              وارد حساب کاربری
            </Link>
            شوید
          </p>
        </div>
      )}
    </div>
  );
}

export default CourseComments;
