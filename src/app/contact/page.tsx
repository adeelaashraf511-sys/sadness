"use client";
import React from "react";

const ContactPage: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-yellow-200 to-orange-300">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>
      <img
        src="/contact.jpg"
        alt="Contact Pic"
        className="w-72 h-72 rounded-2xl shadow-lg border-4 border-white"
      />
      <p className="mt-6 text-lg text-gray-700 px-4 text-center">
        Contact details ya form yahan add kr skti ho.
      </p>
    </main>
  );
};

export default ContactPage;
