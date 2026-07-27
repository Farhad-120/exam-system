import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const totalStudents = await User.countDocuments({
      role: "student",
    });

    const totalResults = await Result.countDocuments();

    const results = await Result.find();

    const highestScore =
      results.length > 0
        ? Math.max(...results.map((r) => r.percentage))
        : 0;

    const averageScore =
      results.length > 0
        ? Number(
            (
              results.reduce(
                (sum, r) => sum + r.percentage,
                0
              ) / results.length
            ).toFixed(2)
          )
        : 0;

    const passCount = results.filter(
      (r) => r.percentage >= 33
    ).length;

    const failCount = results.filter(
      (r) => r.percentage < 33
    ).length;

    const latestResult = await Result.findOne().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      analytics: {
        totalStudents,
        totalResults,
        highestScore,
        averageScore,
        passCount,
        failCount,
        latestResult,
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