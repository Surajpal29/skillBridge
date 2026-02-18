import mongoose from "mongoose"

export interface IProject extends Document{
    title:string,
    description:string,
    requiredSkills: string[];
    companyId: mongoose.Schema.Types.ObjectId;
    deadline?: Date;
    status:string;
    applications:mongoose.Schema.Types.ObjectId
}

const projectSchema = new mongoose.Schema<IProject>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    requiredSkills: [
      {
        type: String,
        trim: true,
      },
    ],

    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    deadline: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["open", "in-progress", "completed"],
      default: "open"
},

applications: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
]

  },
  { timestamps: true }
);

const ProjectModel = mongoose.model<IProject>("Project", projectSchema);
 export default ProjectModel