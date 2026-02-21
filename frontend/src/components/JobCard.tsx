"use client";
import React from "react";

type JobCardProps = {
  title: string;
  company: string;
  location: string;
  type: string; // Full Time / Part Time
  category: string;
  color?: string;
};

export default function JobCard({
  title,
  company,
  location,
  type,
  category,
  color = "bg-indigo-100 text-indigo-800",
}: JobCardProps) {
  return (
    <div className="bg-white/80 backdrop-blur-xl shadow-md rounded-xl p-4 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-gray-500 text-sm">{company} - {location}</p>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full font-medium ${color}`}>
          {type}
        </span>
      </div>
      <div>
        <span className="text-xs font-medium px-2 py-1 border rounded-full text-gray-600">{category}</span>
      </div>
    </div>
  );
}