import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { FaDownload } from "react-icons/fa";
import { BiSolidLockAlt } from "react-icons/bi";

function Chapters({ course, hasPurcheased }) {
  return (
    <div className="mx-auto max-w-7xl px-8 pt-8 shadow-md mt-28 rounded-lg shadow-stone-400">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-[Vazir]">سر فصل های دوره</h1>
        <p className="font-bold">{course.lessonCount} جلسه</p>
      </div>
      {course.chapters.map((chapter) => (
        <div key={chapter.title} className="pt-5 pb-6">
          <Accordion
            type="single"
            className=" w-full mt-2 border-r border-stone-200 rounded-xl "
            dir="rtl"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger className="bg-stone-200 px-3.5 py-3">
                <h4 className="lg:text-xl">{chapter.title}</h4>
              </AccordionTrigger>
              <AccordionContent>
                {chapter.lesson.map((lesson) => (
                  <div
                    className="p-3 gap-3 lg:gap-0 flex items-center justify-between"
                    key={lesson.title}
                  >
                    <div className="flex items-center gap-3.5 lg:basis-2/5 basis-1/12 ">
                      <span>
                        {hasPurcheased ? (
                          <FaDownload className="text-green-500" size={20} />
                        ) : (
                          <BiSolidLockAlt className="text-red-500" size={20} />
                        )}
                      </span>
                      <span
                        className={`lg:text-lg text-xs ${hasPurcheased ? "" : "text-stone-500 "}`}
                      >
                        {lesson.title}
                      </span>
                    </div>
                    <div>
                      {hasPurcheased ? (
                        <p className="lg:text-lg">{lesson.duration}</p>
                      ) : (
                        <p className="text-red-500 text-xs lg:text-lg">
                          قفل شده - برای دسترسی دوره را خریداری کنید.
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ))}
    </div>
  );
}

export default Chapters;
