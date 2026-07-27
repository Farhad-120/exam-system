import mongoose from "mongoose";
import dotenv from "dotenv";

import Question from "../models/Question";
import questions from "../data/questions";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);

    await Question.deleteMany();

    await Question.insertMany(questions);

    console.log("✅ Questions Inserted");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seed();