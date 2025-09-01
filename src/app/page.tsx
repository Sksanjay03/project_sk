"use client";

import React from "react";
import { HomeScreen } from "./components/home";
import CareerGuidance from "./components/career";
import { ContactUs } from "./components/ContactUs";

export default function Page() {
  return (
    <div className="w-full scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/90 text-white flex justify-center gap-8 py-4 z-50">
        <a href="home" className="hover:text-[#00add0]">Home</a>
        <a href="career-guidance" className="hover:text-[#00add0]">Career Guidance</a>
        <a href="contact" className="hover:text-[#00add0]">Contact Us</a>
        <a href="login" className="hover:text-[#00add0]">Login/Signup</a>
      </nav>

      {/* Sections */}
      <section id="home" className="scroll-mt-24">
        <HomeScreen />
      </section>

      <section id="career-guidance" className="scroll-mt-24">
        <CareerGuidance />
      </section>

      <section id="contact" className="scroll-mt-24">
        <ContactUs />
      </section>

      <section id="login" className="scroll-mt-24 min-h-screen flex items-center justify-center">
        <h2 className="text-3xl font-bold">Login / Signup Section</h2>
      </section>
    </div>
  );
}
