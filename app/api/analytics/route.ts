import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const studentId = req.nextUrl.searchParams.get("studentId");

    if (!studentId) {
      return NextResponse.json(
        {
          success: false,
          message: "Student ID is required",
        },
        {
          status: 400,
        }
      );
    }

    // TypeScript Typing Fix
    const filter: any = {
      studentId,
    };

    const results = await Result.find(filter)
      .sort({
        createdAt: 1,
      })
      .lean();

    return NextResponse.json({
      success: true,
      results,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}