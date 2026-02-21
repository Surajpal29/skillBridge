"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaGoogle, FaGithub, FaLinkedin } from "react-icons/fa";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-50 via-purple-50 to-blue-50 p-4">
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl rounded-2xl p-6 md:p-8"
      >
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Create an Account
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Signup to your SkillBridge account
          </p>
        </div>

        {/* Signup Form */}
        <div className="space-y-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Signup Button */}
          <button className="w-full py-2 rounded-xl font-medium text-white bg-linear-to-r from-indigo-600 via-purple-600 to-blue-500 hover:scale-[1.02] active:scale-95 transition">
            Sign Up
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">OR SIGN UP WITH</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Social Signup */}
        <div className="grid grid-cols-3 gap-3">
          <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2 hover:bg-gray-50 transition">
            {<FaGoogle className="text-red-500" size={18}/>}
          </button>
          <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2 hover:bg-gray-50 transition">
            {<FaGithub className="text-gray-800" size={18}/>}
          </button>
          <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2 hover:bg-gray-50 transition">
            {<FaLinkedin className="text-blue-600" size={18}/>}
          </button>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-indigo-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}