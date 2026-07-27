import mongoose, { Schema, Document, Model } from "mongoose";

export interface IResult extends Document {
  studentId: Schema.Types.ObjectId;
  studentName: string;
  examName: string;

  totalQuestion: number;
  correctAnswer: number;
  wrongAnswer: number;

  marks: number;
  percentage: number;
  grade: string;

  certificateId: string;

  examTime?: number;
  attemptNo?: number;
  status?: "Pass" | "Fail";

  createdAt: Date;
  updatedAt: Date;
}

const ResultSchema = new Schema<IResult>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    studentName: {
      type: String,
      required: true,
      trim: true,
    },

    examName: {
      type: String,
      default: "Professional Online Exam",
    },

    totalQuestion: {
      type: Number,
      required: true,
      default: 30,
    },

    correctAnswer: {
      type: Number,
      required: true,
    },

    wrongAnswer: {
      type: Number,
      required: true,
    },

    marks: {
      type: Number,
      required: true,
    },

    percentage: {
      type: Number,
      required: true,
    },

    grade: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pass", "Fail"],
      default: "Fail",
    },

    certificateId: {
      type: String,
      unique: true,
      sparse: true,
    },

    examTime: {
      type: Number,
      default: 30,
    },

    attemptNo: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

const Result: Model<IResult> =
  mongoose.models.Result ||
  mongoose.model<IResult>("Result", ResultSchema);

export default Result;