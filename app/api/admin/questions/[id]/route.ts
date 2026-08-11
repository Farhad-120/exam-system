import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Question";

// ============================
// GET Single Question
// ============================

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const question = await Question.findById(id);

    if (!question) {
      return NextResponse.json(
        {
          success: false,
          message: "Question not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      question,
    });
  } catch (error) {
    console.error("GET Question Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load question",
      },
      {
        status: 500,
      }
    );
  }
}

// ============================
// UPDATE Question
// ============================

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await req.json();

    const question = await Question.findByIdAndUpdate(
      id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!question) {
      return NextResponse.json(
        {
          success: false,
          message: "Question not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      question,
    });
  } catch (error) {
    console.error("PUT Question Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update question",
      },
      {
        status: 500,
      }
    );
  }
}

// ============================
// DELETE Question
// ============================

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const question = await Question.findByIdAndDelete(id);

    if (!question) {
      return NextResponse.json(
        {
          success: false,
          message: "Question not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Question deleted successfully",
    });
  } catch (error) {
    console.error("DELETE Question Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete question",
      },
      {
        status: 500,
      }
    );
  }
}