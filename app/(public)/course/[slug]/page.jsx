import CourseComments from "@/components/Course/CourseComments";
import CourseInfo from "@/components/Course/CourseInfo";
import connectDb from "@/configs/connectDb";
import Comment from "@/models/Comment";
import Course from "@/models/Course";
import { notFound } from "next/navigation";
import User from "@/models/User";

async function Page({ params }) {
  const { slug } = await params;
  await connectDb();
  const courses = await Course.findOne({ slug }).lean();
  if (!courses) notFound();
  const comment = await Comment.find({
    course: courses._id,
    isApproved: true,
  })
    .populate("user", "name")
    .sort({ createAt: -1 })
    .lean();
  const course = JSON.parse(JSON.stringify(courses));
  const comments = JSON.parse(JSON.stringify(comment));
  const calculateTotalDuration = (chapters) => {
    let totalSecends = 0;
    chapters.map((chapters) =>
      chapters.lesson.map((lesson) => {
        if (!lesson.duration) return;
        const parts = lesson.duration.trim().split(":");
        let secend = 0;

        const min = parseInt(parts[0] || 0);
        const sec = parseInt(parts[1] || 0);
        secend = min * 60 + sec;
        totalSecends += secend;
      }),
    );

    const hour = Math.floor(totalSecends / 3600);
    const min = Math.floor((totalSecends % 3600) / 60);
    const secs = totalSecends % 60;

    if (hour > 0) {
      return `${hour} ساعت و ${min} دقیقه`;
    } else if (min > 0) {
      return `${min} دقیقه  ${secs > 0 ? `و ${secs}  ثانیه` : ""}`;
    } else {
      return `${secs} ثانیه`;
    }
  };

  const totalDuration = calculateTotalDuration(course.chapters);
  return (
    <div className="bg-white pb-32 lg:pb-16">
      <CourseInfo
        course={course}
        totalDuration={totalDuration}
        totalLesson={""}
        statusText={""}
        levelText={""}
      />
      <CourseComments slug={slug} comments={comments} />
    </div>
  );
}

export default Page;
