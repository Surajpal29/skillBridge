import mongoose, { Document } from "mongoose";
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "student" | "company" | "admin";
    profilePicture?: string;
    isVerified: boolean;
    skills?: string[];
    githubLink?: string;
    resumeUrl?: string;
    experienceLevel?: string;
    rating: number;
    totalSubmissions: number;
    companyName?: string;
    companyWebsite?: string;
    industry?: string;
    totalProjectsPosted: number;
    comparePassword(password: string): Promise<boolean>;
}
declare const User: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default User;
//# sourceMappingURL=user.model.d.ts.map