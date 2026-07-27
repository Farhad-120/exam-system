import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = 10;
    const search = searchParams.get("search") || "";

    const query: any = {};

    if (search) {
      query.studentName = {
        $regex: search,
        $options: "i",
      };
    }

    const results = await Result.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Result.countDocuments(query);

    return NextResponse.json({
      success: true,
      results,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load results",
      },
      {
        status: 500,
      }
    );
  }
}