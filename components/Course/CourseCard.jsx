import Image from "next/image";
import { PiStudentBold } from "react-icons/pi";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Link from "next/link";

function CourseCard({ course }) {
  return (
    <Link href={`/course/${course.slug}`}>
      <Card className=" rounded-xl p-0 relative transition hover:-translate-y-1 hover:shadow-xl duration-300 ">
        <div className="overflow-hidden relative aspect-video w-full">
          <Image
            priority
            src={course.thumbnail}
            alt={course.title}
            fill
            sizes="(max-width:768px) 100vw,
           (max-width:1024px) 50vw,
           25vw"
            className="object-cover"
          />
        </div>

        <CardHeader>
          <CardTitle className="font-bold text-xl mb-1.5">
            {course.title}
          </CardTitle>
          <CardDescription className="line-clamp-4 text-stone-600">
            {course.shortDescription}
          </CardDescription>
        </CardHeader>

        <CardFooter className="border-t flex justify-between">
          <span className="flex items-center gap-1 justify-center">
            <span>
              <PiStudentBold className="inline" size={16} />
            </span>
            <span>
              {course.studentsCount === 0 ? "" : course.studentsCount}
            </span>
          </span>
          <span>
            {course.isFree ? (
              <span>رایگان</span>
            ) : course.discountPrice ? (
              <div className="flex gap-1 items-center">
                <del className="text-stone-500 text-xs">
                  {course.price.toLocaleString()}
                </del>
                <span>{course.discountPrice.toLocaleString()}تومان </span>
              </div>
            ) : (
              <span>{course.price.toLocaleString()} تومان </span>
            )}
          </span>
        </CardFooter>
        {course.discountPrice && !course.isFree && (
          <span className="flex z-20 items-center justify-center absolute  bg-violet-600 text-stone-50 rounded-full -left-2 -top-2  w-8 h-8 ">
            {getDiscountPercent(course.discountPrice, course.price)}%
          </span>
        )}
      </Card>
    </Link>
  );
}
function getDiscountPercent(discunt, price) {
  return Math.round(((price - discunt) / price) * 100);
}

export default CourseCard;
