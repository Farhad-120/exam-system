import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;

  role: "student" | "admin";
  status: "active" | "inactive";

  roll?: string;
  registration?: string;
  phone?: string;
  institute?: string;

  totalExam: number;

  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    roll: {
      type: String,
      default: "",
    },

    registration: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    institute: {
      type: String,
      default: "",
    },

    totalExam: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;