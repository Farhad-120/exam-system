import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Result from "@/models/Result";
import mongoose from "mongoose";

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

    const student = await User.findById(studentId).select("-password");

    if (!student) {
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

   if (!mongoose.Types.ObjectId.isValid(studentId)) {
  return NextResponse.json(
    {
      success: false,
      message: "Invalid Student ID",
    },
    {
      status: 400,
    }
  );
}

const results = await Result.find({
  studentId: new mongoose.Types.ObjectId(studentId),
} as any)
.sort({ createdAt: -1 })
.lean();

    const totalExam = results.length;

    const highestScore =
      totalExam > 0
        ? Math.max(...results.map((r) => r.percentage))
        : 0;

    const averageScore =
      totalExam > 0
        ? Number(
            (
              results.reduce(
                (sum, r) => sum + r.percentage,
                0
              ) / totalExam
            ).toFixed(2)
          )
        : 0;

    return NextResponse.json({
      success: true,
      student,
      stats: {
        totalExam,
        highestScore,
        averageScore,
        latestResult: results[0] || null,
      },
    });
  } catch (error) {
    console.error(error);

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