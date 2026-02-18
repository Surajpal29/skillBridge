import mongoose, {Schema, Types } from "mongoose";

export type SubmissionStatus =
  | "submitted"
  | "shortlisted"
  | "rejected"
  | "selected";

export interface ISubmission {
  studentId: Types.ObjectId;
  projectId: Types.ObjectId;
  githubLink: string;
  score: number;
  status: SubmissionStatus;
  createdAt: Date;
  updatedAt: Date;
}

const submissionSchema = new Schema<ISubmission>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    githubLink: {
      type: String,
      required: true,
      trim: true,
    },

    score: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["submitted", "shortlisted", "rejected", "selected"],
      default: "submitted",
    },
  },
  { timestamps: true }
);

// Prevent duplicate submission
submissionSchema.index(
  { studentId: 1, projectId: 1 },
  { unique: true }
);

export const Submission = mongoose.model<ISubmission>(
  "Submission",
  submissionSchema
);
