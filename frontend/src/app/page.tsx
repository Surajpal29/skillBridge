"use client"
import Navbar from "@/components/Navbar";
import Link from "next/link";
import {motion} from "framer-motion"
import JobSection from "@/components/JobSection";
import { useEffect, useState } from "react";
import Loading from "./loading";

export default  function page() {
  const [loading,setLoading]=useState(true)
  useEffect(()=>{
    setLoading(false)
  },[])

  if(loading)  return <Loading/>; 
  

   const featuredJobs = [
    { title: "Email Marketing", company: "Revolut", location: "Madrid, Spain", type: "Full Time", category: "Marketing" },
    { title: "Brand Designer", company: "Dropbox", location: "San Francisco, USA", type: "Full Time", category: "Design" },
    { title: "Product Designer", company: "OnePlus", location: "Manchester, UK", type: "Full Time", category: "Design" },
  ];

  const latestJobs = [
    { title: "Social Media Assistant", company: "Notion", location: "Paris, France", type: "Full Time", category: "Marketing" },
    { title: "Brand Designer", company: "Dropbox", location: "San Francisco, USA", type: "Full Time", category: "Design" },
    { title: "Interactive Developer", company: "FortaNet", location: "Hamburg, Germany", type: "Full Time", category: "Engineering" },
  ];
    

  return (<>
    <Navbar/>
      <main className="min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-blue-50">

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto pt-32 px-4 md:pt-40 gap-10">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900">
            Build Your Career with SkillBridge
          </h1>
          <p className="text-gray-600 text-lg md:text-xl">
            Connect with top projects, showcase your skills, and land real-world
            opportunities with our student-friendly platform.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
            >
              Get Started
            </Link>
            <Link
              href="/projects"
              className="px-6 py-3 rounded-xl font-medium border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition"
            >
              Explore Projects
            </Link>
          </div>
        </motion.div>

        {/* Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <img
            src="/hero-illustration.png" // Replace with your illustration
            alt="SkillBridge Hero"
            className="w-full max-w-lg mx-auto"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-3 gap-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-xl shadow-md rounded-2xl p-6"
        >
          <h3 className="text-xl font-semibold mb-2">Showcase Your Skills</h3>
          <p className="text-gray-500">
            Create a profile and demonstrate your talents to top recruiters.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-xl shadow-md rounded-2xl p-6"
        >
          <h3 className="text-xl font-semibold mb-2">Work on Real Projects</h3>
          <p className="text-gray-500">
            Gain practical experience by collaborating on live projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl shadow-md rounded-2xl p-6"
        >
          <h3 className="text-xl font-semibold mb-2">Connect with Companies</h3>
          <p className="text-gray-500">
            Build your network and land opportunities that fit your skillset.
          </p>
        </motion.div>
      </section>

      {/* Featured Jobs */}
      <JobSection title="Featured Jobs" jobs={featuredJobs} seeAllLink="/jobs" />

      {/* Latest Jobs Open */}
      <JobSection title="Latest Jobs Open" jobs={latestJobs} seeAllLink="/jobs" />

      {/* Call to Action */}
      <section className="bg-indigo-600 text-white py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to kickstart your career?
        </h2>
        <p className="text-lg mb-6">
          Join SkillBridge today and take your first step toward real-world experience.
        </p>
        <Link
          href="/signup"
          className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
        >
          Sign Up Now
        </Link>
      </section>

       
    </main>
  
  </>
  )
}

