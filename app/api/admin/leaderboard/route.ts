import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";

export async function GET() {
  try {
    await connectDB();

    const leaderboard = await Result.find()
      .sort({ percentage: -1, marks: -1 })
      .limit(10)
      .select(
        "studentName examName marks percentage grade createdAt"
      );

    return NextResponse.json({
      success: true,
      leaderboard,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load leaderboard",
      },
      {
        status: 500,
      }
    );
  }
}