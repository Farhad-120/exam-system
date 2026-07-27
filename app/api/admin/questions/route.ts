import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Question";

// Get All Questions
export async function GET() {
  try {
    await connectDB();

    const questions = await Question.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load questions",
      },
      {
        status: 500,
      }
    );
  }
}

// Create Question
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const question = await Question.create(body);

    return NextResponse.json({
      success: true,
      question,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create question",
      },
      {
        status: 500,
      }
    );
  }
}