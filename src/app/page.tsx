"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-200 to-purple-300">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">
        Welcome to My Website
      </h1>
      <img
        src="/hero.jpg"
        alt="Home Pic"
        className="w-72 h-72 rounded-2xl shadow-lg border-4 border-white"
      />
      <p className="mt-6 text-lg text-gray-700">
        Ye simple Next.js 15 website hai with Tailwind CSS.
      </p>
    </main>
  );
};

export default HomePage;
