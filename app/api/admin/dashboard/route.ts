import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Question from "@/models/Question";
import Exam from "@/models/Exam";
import Result from "@/models/Result";

export async function GET() {
  try {
    await connectDB();

    const totalStudents = await User.countDocuments({ role: "student" });
    const totalQuestions = await Question.countDocuments();
    const totalExams = await Exam.countDocuments();
    const results = await Result.find();

    const passCount = results.filter((r) => r.status === "Pass").length;
    const passRate =
      results.length > 0
        ? Number(((passCount / results.length) * 100).toFixed(1))
        : 0;

    return NextResponse.json({
      success: true,
      students: totalStudents,
      questions: totalQuestions,
      exams: totalExams,
      passRate: `${passRate}%`,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load dashboard data",
      },
      { status: 500 }
    );
  }
}