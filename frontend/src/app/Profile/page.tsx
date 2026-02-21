// pages/profile.tsx
import { NextPage } from "next";
import Image from "next/image";

interface UserProfile {
  name: string;
  email: string;
  role: "student" | "company" | "admin";
  skills: string[];
  githubLink?: string;
  avatarUrl?: string;
  projects?: { title: string; status: string; score?: number }[];
}

const user: UserProfile = {
  name: "Suraj Pal",
  email: "suraj@example.com",
  role: "student",
  skills: ["React", "TypeScript", "Node.js", "Docker", "Next.js"],
  githubLink: "https://github.com/surajpal",
  avatarUrl: "/avatar.png", // replace with your avatar
  projects: [
    { title: "Portfolio Website", status: "Completed", score: 95 },
    { title: "SkillBridge App", status: "In Progress" },
    { title: "Chat App", status: "Completed", score: 88 },
  ],
};

const Profile: NextPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-tr from-indigo-50  to-indigo-100 flex justify-center text-black items-start py-10 px-4">
      <div className="w-full max-w-5xl bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 mb-10">
          <div className="w-32 h-32 relative rounded-full overflow-hidden ring-4 ring-gray-500/10">
            <Image
              src={user.avatarUrl || "/default-avatar.png"}
              alt="User Avatar"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold  drop-shadow-lg">
              {user.name}
            </h1>
            <p className="text-gray/80 mt-1">{user.email}</p>
            <span className="inline-block mt-3 px-4 py-1 text-sm font-medium bg-white/30  rounded-full capitalize">
              {user.role}
            </span>
            {user.githubLink && (
              <div className="mt-3">
                <a
                  href={user.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" underline hover:text-yellow-200 transition"
                >
                  GitHub Profile
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 drop-shadow-md">
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {user.skills.map((skill, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white/30  rounded-full text-sm font-medium hover:bg-white/50 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        {user.projects && user.projects.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold  mb-4 drop-shadow-md">
              Projects
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {user.projects.map((project, i) => (
                <div
                  key={i}
                  className="bg-white/20 backdrop-blur-md rounded-xl p-5 hover:scale-105 transition transform shadow-lg"
                >
                  <h3 className="text-xl font-semibold  mb-2">
                    {project.title}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-1 ${
                      project.status === "Completed"
                        ? "text-green-300"
                        : "text-yellow-300"
                    }`}
                  >
                    Status: {project.status}
                  </p>
                  {project.score && (
                    <p className="text-sm ">Score: {project.score}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;