import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";
import Question from "@/models/Question";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const results = await Result.find();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalQuestions = await Question.countDocuments();

    const totalAttempts = results.length;
    const passCount = results.filter((r) => r.status === "Pass").length;
    const failCount = totalAttempts - passCount;
    const passRate =
      totalAttempts > 0
        ? Number(((passCount / totalAttempts) * 100).toFixed(1))
        : 0;

    const avgPercentage =
      totalAttempts > 0
        ? Number(
            (
              results.reduce((sum, r) => sum + (r.percentage || 0), 0) /
              totalAttempts
            ).toFixed(1)
          )
        : 0;

    const examMap: any = {};

    for (const r of results) {
      const name = r.examName || "Unknown";

      if (!examMap[name]) {
        examMap[name] = { attempts: 0, pass: 0, totalPercentage: 0 };
      }

      examMap[name].attempts += 1;
      examMap[name].totalPercentage += r.percentage || 0;

      if (r.status === "Pass") {
        examMap[name].pass += 1;
      }
    }

    const examSummary = Object.entries(examMap).map(function (entry) {
      const name = entry[0];
      const data: any = entry[1];

      return {
        examName: name,
        attempts: data.attempts,
        passCount: data.pass,
        failCount: data.attempts - data.pass,
        avgPercentage: Number((data.totalPercentage / data.attempts).toFixed(1)),
      };
    });

    const gradeMap: any = {};

    for (const r of results) {
      const g = r.grade || "N/A";
      gradeMap[g] = (gradeMap[g] || 0) + 1;
    }

    const gradeDistribution = Object.entries(gradeMap).map(function (entry) {
      return { grade: entry[0], count: entry[1] };
    });

    return NextResponse.json({
      success: true,
      summary: {
        totalStudents: totalStudents,
        totalQuestions: totalQuestions,
        totalAttempts: totalAttempts,
        passCount: passCount,
        failCount: failCount,
        passRate: passRate,
        avgPercentage: avgPercentage,
      },
      examSummary: examSummary,
      gradeDistribution: gradeDistribution,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load reports",
      },
      { status: 500 }
    );
  }
}