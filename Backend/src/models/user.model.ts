import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";

/* =======================
   1️⃣ Base Interface (Schema Fields Only)
======================= */
export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "student" | "company" | "admin";
  profilePicture?: string;
  isVerified: boolean;

  githubLink?: string;
  resumeUrl?: string;
  experienceLevel?: string;
  rating?: number;
}

/* =======================
   2️⃣ Instance Methods Interface
======================= */
export interface IUserMethods {
  comparePassword(password: string): Promise<boolean>;
}

/* =======================
   3️⃣ Model Type
======================= */
type UserModelType = mongoose.Model<IUser, {}, IUserMethods>;

/* =======================
   4️⃣ Schema
======================= */
const userSchema = new Schema<IUser, UserModelType, IUserMethods>(
  {
    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ["student", "company", "admin"],
      default: "student",
    },

    profilePicture: String,
    isVerified: { type: Boolean, default: false },

    // skills: [String],
    githubLink: String,
    resumeUrl: String,
    experienceLevel: String,
    // rating: { type: Number, default: 0 },
    // totalSubmissions: { type: Number, default: 0 },

    // companyName: String,
    // companyWebsite: String,
    // industry: String,
    // totalProjectsPosted: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* =======================
   5️⃣ Password Hash Middleware
======================= */
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

/* =======================
   6️⃣ Compare Password Method
======================= */
userSchema.methods.comparePassword = async function (
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, this.password);
};

/* =======================
   7️⃣ Model Export
======================= */
const UserModel = mongoose.model<IUser, UserModelType>(
  "User",
  userSchema
);

export default UserModel;
