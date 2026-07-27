import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Result from "@/models/Result";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ certificateId: string }> }
) {
  await connectDB();

  const { certificateId } = await params;

  const result = await Result.findOne({
    certificateId,
  });

  if (!result) {
    return NextResponse.json(
      {
        success: false,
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
}