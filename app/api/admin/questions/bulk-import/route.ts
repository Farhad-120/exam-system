import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Question";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const rows = body.questions;

    if (!rows || !Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No questions provided",
        },
        { status: 400 }
      );
    }

    const validQuestions = [];
    const skipped = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];

      const question = row.question ? String(row.question).trim() : "";

      const options = [
        row.optionA ? String(row.optionA).trim() : "",
        row.optionB ? String(row.optionB).trim() : "",
        row.optionC ? String(row.optionC).trim() : "",
        row.optionD ? String(row.optionD).trim() : "",
      ];

      const answer = Number(row.answer);

      const category = row.category
        ? String(row.category).trim()
        : "General";

      const difficulty = row.difficulty
        ? String(row.difficulty).trim()
        : "Medium";

      const isValid =
        question &&
        options[0] &&
        options[1] &&
        options[2] &&
        options[3] &&
        !isNaN(answer) &&
        answer >= 0 &&
        answer <= 3;

      if (isValid) {
        validQuestions.push({
          question: question,
          options: options,
          answer: answer,
          category: category,
          difficulty: difficulty,
        });
      } else {
        skipped.push({
          row: i + 1,
          reason: "Missing or invalid fields",
        });
      }
    }

    if (validQuestions.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No valid questions found in file",
          skipped: skipped,
        },
        { status: 400 }
      );
    }

    const inserted = await Question.insertMany(validQuestions);

    return NextResponse.json({
      success: true,
      insertedCount: inserted.length,
      skippedCount: skipped.length,
      skipped: skipped,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to import questions",
      },
      { status: 500 }
    );
  }
}