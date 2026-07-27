import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import User from "@/models/User";
import Result from "@/models/Result";
import Question from "@/models/Question";

export async function GET() {
  try {
    await connectDB();

    const totalStudents = await User.countDocuments({
      role: "student",
    });

    const totalQuestions = await Question.countDocuments();

    const totalExams = await Result.countDocuments();

    const results = await Result.find().lean();

    const averageScore =
      results.length > 0
        ? Number(
            (
              results.reduce(
                (sum: number, item: any) =>
                  sum + item.percentage,
                0
              ) / results.length
            ).toFixed(2)
          )
        : 0;

    const passCount = results.filter(
      (item: any) => item.status === "Pass"
    ).length;

    const failCount = results.filter(
      (item: any) => item.status === "Fail"
    ).length;

    const highestScore =
      results.length > 0
        ? Math.max(
            ...results.map(
              (item: any) => item.percentage
            )
          )
        : 0;

    const lowestScore =
      results.length > 0
        ? Math.min(
            ...results.map(
              (item: any) => item.percentage
            )
          )
        : 0;

    return NextResponse.json({
      success: true,

      totalStudents,

      totalQuestions,

      totalExams,

      averageScore,

      passCount,

      failCount,

      highestScore,

      lowestScore,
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