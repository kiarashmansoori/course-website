import mongoose from "mongoose";

const LessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  duration: {
    type: String,
    required: true,
  },
  isFree: {
    type: Boolean,
    default: false,
  },

  videoUrl: {
    type: String,
    required: true,
  },
});
const chaptersSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  lesson: {
    type: [LessonSchema],
    default: [],
  },
});

const CourseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },

    fullDescription: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
      required: false,
    },
    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
      default: null,
    },
    isFree: {
      type: Boolean,
      default: false,
    },
    chapters: {
      type: [chaptersSchema],
      default: [],
    },
    totalDuration: {
      type: String,
      default: "",
    },
    lessonCount: {
      type: Number,
      default: 0,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    status: {
      type: String,
      enum: ["draft", "published", "comingsoon"],
      default: "draft",
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
    category: {
      type: String,
      enum: ["Programming", "Design", "Marketing", "Business"],
      required: "Programming",
    },

    commentsCount: {
      type: Number,
      default: 0,
    },
    studentsCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export default mongoose.models.course || mongoose.model("course", CourseSchema);
