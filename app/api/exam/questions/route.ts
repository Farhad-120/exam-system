import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Question";

export async function GET() {
  try {
    await connectDB();

    const questions = await Question.aggregate([
      { $sample: { size: 30 } },
      {
        $project: {
          answer: 0,
        },
      },
    ]);

    return NextResponse.json({
      success: true,
      questions,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to load questions",
      },
      { status: 500 }
    );
  }
}