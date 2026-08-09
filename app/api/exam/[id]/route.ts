import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Exam from "@/models/Exam";
import Question from "@/models/Question";
import mongoose from "mongoose";

// ============================
// GET Single Exam
// ============================

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    void Question;

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Exam ID",
        },
        {
          status: 400,
        }
      );
    }

    const exam = await Exam.findById(id);

    if (!exam) {
      return NextResponse.json(
        {
          success: false,
          message: "Exam not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      exam,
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

// ============================
// UPDATE Exam
// ============================

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await req.json();

    const exam = await Exam.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!exam) {
      return NextResponse.json(
        {
          success: false,
          message: "Exam not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      exam,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Update Failed",
      },
      {
        status: 500,
      }
    );
  }
}

// ============================
// DELETE Exam
// ============================

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const exam = await Exam.findByIdAndDelete(id);

    if (!exam) {
      return NextResponse.json(
        {
          success: false,
          message: "Exam not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Exam Deleted Successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Delete Failed",
      },
      {
        status: 500,
      }
    );
  }
}