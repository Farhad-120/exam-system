import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    await connectDB();

    const { id } = await params;

    const result = await Result.findById(id);

    if (!result) {
      return NextResponse.json(
        {
          success: false,
          message: "Result not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      result,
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