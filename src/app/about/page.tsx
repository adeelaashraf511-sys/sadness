"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-green-200 to-blue-200">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">About Us</h1>
      <img
        src="/about.jpg"
        alt="About Pic"
        className="w-72 h-72 rounded-2xl shadow-lg border-4 border-white"
      />
      <p className="mt-6 text-lg text-gray-700 px-4 text-center">
        Ye About page hai jahan apni website ya business ke baray me info likh
        skti ho.
      </p>
    </main>
  );
};

export default AboutPage;
