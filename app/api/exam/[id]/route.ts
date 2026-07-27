import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Exam from "@/models/Exam";
import Question from "@/models/Question";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const exam = await Exam.findById(id).populate(
      "questions"
    );

    if (!exam) {
      return NextResponse.json(
        { success: false, message: "Exam not found" },
        { status: 404 }
      );
    }

    const safeQuestions = (exam.questions as any[]).map(
      (q: any) => ({
        _id: q._id,
        question: q.question,
        options: q.options,
        category: q.category,
        difficulty: q.difficulty,
      })
    );

    return NextResponse.json({
      success: true,
      exam: {
        _id: exam._id,
        title: exam.title,
        description: exam.description,
        duration: exam.duration,
        passingMarks: exam.passingMarks,
        totalQuestions: exam.totalQuestions,
        questions: safeQuestions,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Failed to load exam" },
      { status: 500 }
    );
  }
}