import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Question";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { category, difficulty, count } = body;

    const filter: any = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (difficulty && difficulty !== "All") {
      filter.difficulty = difficulty;
    }

    const requiredCount = Number(count) || 10;

    // MongoDB Aggregation দিয়ে Random Question বাছাই
    const questions = await Question.aggregate([
      { $match: filter },
      { $sample: { size: requiredCount } },
    ]);

    if (questions.length < requiredCount) {
      return NextResponse.json({
        success: true,
        questions,
        warning: `শুধু ${questions.length}টি Question পাওয়া গেছে (আপনি ${requiredCount}টি চেয়েছিলেন)। এই Category/Difficulty-তে আরও Question যোগ করুন।`,
      });
    }

    return NextResponse.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate random questions",
      },
      { status: 500 }
    );
  }
}