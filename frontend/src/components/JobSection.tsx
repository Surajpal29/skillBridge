"use client";
import React from "react";
import JobCard from "./JobCard";

type Job = {
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
};

type JobSectionProps = {
  title: string;
  jobs: Job[];
  seeAllLink?: string;
};

export default function JobSection({ title, jobs, seeAllLink }: JobSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        {seeAllLink && (
          <a href={seeAllLink} className="text-indigo-600 hover:underline text-sm">
            See all &rarr;
          </a>
        )}
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {jobs.map((job, idx) => (
          <JobCard key={idx} {...job} />
        ))}
      </div>
    </section>
  );
}