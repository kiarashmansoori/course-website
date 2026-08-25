import { RiGraduationCapFill } from "react-icons/ri";
import { FaMicrophone } from "react-icons/fa";
import { MdArticle } from "react-icons/md";

import { FaHome } from "react-icons/fa";
import Link from "next/link";

function LgSheet() {
  return (
    <div>
      <ul className="flex gap-9 text-xl  ">
        <li>
          <Link href="/" className="flex gap-1 whitespace-nowrap ">
            <FaHome className="inline" />
            <span>صفحه اصلی</span>
          </Link>
        </li>
        <li>
          <Link href="/courses" className="flex gap-1 whitespace-nowrap">
            <RiGraduationCapFill className="inline" />
            <span> دوره های آموزشی</span>
          </Link>
        </li>
        <li>
          <Link href="/podcast" className="flex gap-1 whitespace-nowrap">
            <FaMicrophone className="inline" />
            <span> پادکست</span>
          </Link>
        </li>
        <li>
          <Link href="/articles" className="flex gap-1 whitespace-nowrap">
            <MdArticle className="inline" />
            <span> مقاله ها</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default LgSheet;
