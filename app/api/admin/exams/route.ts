import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Exam from "@/models/Exam";

export async function GET() {
  try {
    await connectDB();

    const exams = await Exam.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      exams,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const exam = await Exam.create(body);

    return NextResponse.json({
      success: true,
      exam,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}