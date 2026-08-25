import { GiHamburgerMenu } from "react-icons/gi";
import { RiGraduationCapFill } from "react-icons/ri";
import { FaMicrophone } from "react-icons/fa";
import { MdArticle } from "react-icons/md";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaHome } from "react-icons/fa";
import Link from "next/link";

function SheetH() {
  return (
    <Sheet className="text-left">
      <SheetTrigger>
        <GiHamburgerMenu size={25} />
      </SheetTrigger>
      <SheetContent className="pt-10 pr-2.5" side="right">
        <SheetHeader>
          <SheetTitle>
            <p className="text-center">
              <span className="text-stone-500">Kiarash</span>_Co
            </p>
          </SheetTitle>
        </SheetHeader>
        <ul className="flex flex-col gap-5">
          <li>
            <Link href="/" className="space-x-1">
              <FaHome className="inline" />
              <span>صفحه اصلی</span>
            </Link>
          </li>
          <li>
            <Link href="/courses" className="space-x-1">
              <RiGraduationCapFill className="inline" />
              <span> دوره های آموزشی</span>
            </Link>
          </li>
          <li>
            <Link href="/podcast" className="space-x-1">
              <FaMicrophone className="inline" />
              <span> پادکست</span>
            </Link>
          </li>
          <li>
            <Link href="/articles" className="space-x-1">
              <MdArticle className="inline" />
              <span> مقاله ها</span>
            </Link>
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  );
}

export default SheetH;
