import mongoose, { Schema, Document, Model } from "mongoose";

export interface IExam extends Document {
  title: string;
  description: string;
  duration: number;
  totalQuestions: number;
  passingMarks: number;
  startDate: Date;
  endDate: Date;
  status: "Draft" | "Published";
  questions: mongoose.Types.ObjectId[];
}

const ExamSchema = new Schema<IExam>(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    duration: {
      type: Number,
      default: 30,
    },

    totalQuestions: {
      type: Number,
      default: 30,
    },

    passingMarks: {
      type: Number,
      default: 33,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },

    questions: [
      {
        type: Schema.Types.ObjectId,
        ref: "Question",
        default: [],
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Exam: Model<IExam> =
  mongoose.models.Exam ||
  mongoose.model<IExam>("Exam", ExamSchema);

export default Exam;