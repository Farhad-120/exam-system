import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Exam from "@/models/Exam";

export async function GET() {
  try {
    await connectDB();

    const exams = await Exam.find({
      status: "Published",
    }).select(
      "title description duration totalQuestions passingMarks startDate endDate"
    );

    return NextResponse.json({
      success: true,
      exams,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load exams",
      },
      { status: 500 }
    );
  }
}