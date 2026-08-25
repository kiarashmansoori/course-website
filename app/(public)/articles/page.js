import React from "react";
import { Palette, Megaphone, TrendingUp, Code2 } from "lucide-react";
import FeaturedArticle from "@/components/article/FeaturedArticle";
import ArticleList from "@/components/article/ArticleList";

const featuredArticle = {
  category: "برنامه‌نویسی",
  title: "بهترین روش‌های تمیز کردن کد در پروژه‌های بزرگ",
  description:
    "نوشتن کد تمیز نه تنها نگهداری پروژه را آسان می‌کند، بلکه همکاری در تیم را نیز بهبود می‌بخشد. در این مقاله با اصول و تکنیک‌های عملی آشنا خواهید شد.",
  author: { name: "امیرحسین رحیمی" },
  readTime: "۱۲",
};

const articles = [
  {
    id: 1,
    icon: Palette,
    tone: "design",
    category: "طراحی",
    title: "روانشناسی رنگ‌ها در طراحی تجربه کاربری",
    description:
      "رنگ‌ها تاثیر عمیقی بر احساس و رفتار کاربران دارند. در این مقاله چگونگی انتخاب رنگ مناسب را بررسی می‌کنیم.",
    readTime: "۶ دقیقه مطالعه",
    views: "۳.۴ هزار بازدید",
  },
  {
    id: 2,
    icon: Megaphone,
    tone: "marketing",
    category: "بازاریابی",
    title: "استراتژی بازاریابی محتوایی برای استارتاپ‌ها",
    description:
      "محتوا قلب تپنده هر کسب‌وکاری است. با این استراتژی‌ها مخاطبان هدف را جذب و تبدیل کنید.",
    readTime: "۶ دقیقه مطالعه",
    views: "۲.۱ هزار بازدید",
  },
  {
    id: 3,
    icon: TrendingUp,
    tone: "business",
    category: "کسب‌وکار",
    title: "مدل کسب‌وکار Lean Canvas به زبان ساده",
    description:
      "با Lean Canvas در کمترین زمان مدل کسب‌وکار خود را طراحی و اعتبارسنجی کنید.",
    readTime: "۶ دقیقه مطالعه",
    views: "۱.۸ هزار بازدید",
  },
  {
    id: 4,
    icon: Code2,
    tone: "frontend",
    category: "فرانت‌اند",
    title: "مقایسه React و Vue در سال ۱۴۰۳",
    description:
      "بررسی جامع دو فریمورک محبوب برای انتخاب بهتر در پروژه‌های مختلف.",
    readTime: "۴ دقیقه مطالعه",
    views: "۴.۷ هزار بازدید",
  },
];

export default function Page() {
  return (
    <section
      dir="rtl"
      className="w-full bg-slate-50 px-4 py-8 sm:px-6 lg:px-10 lg:py-10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        <FeaturedArticle article={featuredArticle} />
        <ArticleList articles={articles} />
      </div>
    </section>
  );
}
