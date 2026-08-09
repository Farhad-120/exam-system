import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

import { connectDB } from "@/lib/mongodb";

import Exam from "@/models/Exam";
import Question from "@/models/Question";
import Result from "@/models/Result";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const { studentId, examId, answers } = body;

    const user = await User.findById(studentId);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Student not found",
        },
        {
          status: 404,
        }
      );
    }

    const exam = await Exam.findById(examId);

    if (!exam) {
      return NextResponse.json(
        {
          success: false,
          message: "Exam not found",
        },
        {
          status: 404,
        }
      );
    }

    const questionIds = exam.questions.map((id: any) =>
      id.toString()
    );

    const questions = await Question.find({
      _id: { $in: questionIds },
    });

    let correct = 0;
    let wrong = 0;

    for (const question of questions) {
      const selected = answers.find(
        (a: any) =>
          a.questionId === question._id.toString()
      );

      if (!selected) continue;

      if (selected.selectedAnswer === question.answer) {
        correct++;
      } else {
        wrong++;
      }
    }

    const totalQuestion = questions.length;

    const marks = correct;

    const percentage = Number(
      ((correct / totalQuestion) * 100).toFixed(2)
    );

    let grade = "F";

    if (percentage >= 80) grade = "A+";
    else if (percentage >= 70) grade = "A";
    else if (percentage >= 60) grade = "A-";
    else if (percentage >= 50) grade = "B";
    else if (percentage >= 40) grade = "C";
    else if (percentage >= 33) grade = "D";

    // ✅ Fix: marks (সংখ্যা) না, percentage দিয়ে Compare করা হচ্ছে
    const status =
      percentage >= exam.passingMarks ? "Pass" : "Fail";

    const certificateId = crypto.randomUUID();

    const previousAttempts = await Result.countDocuments({
      studentId,
      examName: exam.title,
    });

    const attemptNo = previousAttempts + 1;

    const result = await Result.create({
      studentId,

      studentName: user.name,

      examName: exam.title,

      totalQuestion,

      correctAnswer: correct,

      wrongAnswer: wrong,

      marks,

      percentage,

      grade,

      status,

      certificateId,

      attemptNo,

      examTime: exam.duration,
    });

    await User.findByIdAndUpdate(studentId, {
      $inc: { totalExam: 1 },
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Result submission failed",
      },
      {
        status: 500,
      }
    );
  }
}