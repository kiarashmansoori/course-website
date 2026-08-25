import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

function Capture({ chapters, setChapters }) {
  function addChapter() {
    setChapters((prev) => [
      ...prev,
      {
        title: "",
        lesson: [{ title: "", duration: "", isFree: false, videoUrl: "" }],
      },
    ]);
  }
  function addLesson(chindex) {
    setChapters((prev) =>
      prev.map((ch, i) =>
        i === chindex
          ? {
              ...ch,
              lesson: [
                ...ch.lesson,
                { title: "", duration: "", isFree: false, videoUrl: "" },
              ],
            }
          : ch,
      ),
    );
  }
  function deleteChapter(index) {
    if (chapters.length > 1) {
      setChapters((prev) => prev.filter((_, i) => i != index));
    }
  }
  function removeLesson(chIndex, lesIndex) {
    setChapters((prev) =>
      prev.map((ch, i) =>
        i === chIndex
          ? { ...ch, lesson: ch.lesson.filter((_, i) => i != lesIndex) }
          : ch,
      ),
    );
  }
  function updateChapterTitle(index, field, value) {
    setChapters((prev) =>
      prev.map((prev, i) => (i == index ? { ...prev, [field]: value } : prev)),
    );
  }
  function updateLesson(chIndex, lesIndex, field, value) {
    setChapters((prev) =>
      prev.map((chapter, i) =>
        i === chIndex
          ? {
              ...chapter,
              lesson: chapter.lesson.map((lesson, i) =>
                i === lesIndex ? { ...lesson, [field]: value } : lesson,
              ),
            }
          : chapter,
      ),
    );
  }

  return (
    <div className="border border-dashed border-stone-500 rounded-md py-5 px-1.5 mt-5 bg-stone-100">
      <h2 className="text-xl">فصل ها و درس ها</h2>
      {chapters.map((chapter, chIndex) => (
        <div key={chIndex}>
          <Accordion type="single" className="w-full mt-2 mb-2 " dir="rtl">
            <AccordionItem value="item-1">
              <AccordionTrigger className="flex items-center gap-1.5">
                <Label className="lg:basis-1/17 lg:text-lg text-stone-500">
                  فصل {chIndex + 1}
                </Label>
                <Input
                  value={chapter.title || ""}
                  onChange={(e) =>
                    updateChapterTitle(chIndex, "title", e.target.value)
                  }
                  className="basis-2/3 lg:py-5"
                  placeholder="عنوان فصل را وارد کنید"
                />
                <div>
                  {chapters.length > 1 && (
                    <span
                      onClick={() => deleteChapter(chIndex)}
                      className="bg-violet-500 p-1 rounded-md text-stone-100 text-[9px]lg:text-md lg:mr-4 cursor-pointer"
                    >
                      حذف دوره
                    </span>
                  )}
                </div>
              </AccordionTrigger>

              {chapter.lesson.map((lesson, lesIndex) => {
                return (
                  <div key={lesIndex}>
                    <AccordionContent className=" p-2.5 rounded-md">
                      <div className="flex gap-7 flex-col lg:flex-row">
                        <Input
                          value={lesson.title || ""}
                          onChange={(e) =>
                            updateLesson(
                              chIndex,
                              lesIndex,
                              "title",
                              e.target.value,
                            )
                          }
                          className="basis-1/2 lg:basis-2/3 lg:py-5"
                          placeholder={`عنوان درس ${lesIndex + 1}`}
                        />
                        <Input
                          value={lesson.duration || ""}
                          onChange={(e) =>
                            updateLesson(
                              chIndex,
                              lesIndex,
                              "duration",
                              e.target.value,
                            )
                          }
                          className="basis-1/5 lg:py-5"
                          placeholder="مدت زمان مثال:۱۲:۵۰"
                        />
                        <div className="flex items-center gap-2 ">
                          <Input
                            value={lesson.isFree}
                            onChange={(e) =>
                              updateLesson(
                                chIndex,
                                lesIndex,
                                "isFree",
                                e.target.checked,
                              )
                            }
                            className="w-4 h-4"
                            type="checkbox"
                          />
                          <Label>رایگان</Label>
                        </div>
                      </div>
                      <Input
                        value={lesson.videoUrl || ""}
                        onChange={(e) =>
                          updateLesson(
                            chIndex,
                            lesIndex,
                            "videoUrl",
                            e.target.value,
                          )
                        }
                        className="lg:py-5 mt-6"
                        placeholder="ادرس ویدیو"
                      />
                      {chapter.lesson.length > 1 && (
                        <Button
                          onClick={() => removeLesson(chIndex, lesIndex)}
                          className="w-full bg-violet-500 mt-2.5"
                        >
                          حذف
                        </Button>
                      )}
                    </AccordionContent>
                  </div>
                );
              })}
              <Button
                type="button"
                onClick={() => addLesson(chIndex)}
                className="mt-5 py-5 bg-stone-600"
              >
                +اضافه کردن دوره جدید
              </Button>
            </AccordionItem>
          </Accordion>
        </div>
      ))}
      <Button onClick={() => addChapter()} className="w-full py-5 bg-stone-800">
        + اضافه کردن فصل جدید
      </Button>
    </div>
  );
}

export default Capture;
