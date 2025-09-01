"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export const HomeScreen = () => {
  return (
    <div className="relative w-full min-h-screen bg-[#ebfcff] overflow-hidden">
      {/* ================= NAVBAR ================= */}
<nav className="fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-20 py-4 bg-black/90 text-white z-50">
        <div className="flex items-center gap-2">
          <Image src="/logs.png" alt="Logo" width={120} height={60} />
        </div>
<div className="flex items-center gap-8 text-sm md:text-base">
    <Link href="home" className="hover:text-[#00add0]">Home</Link>
    <Link href="career" className="hover:text-[#00add0]">Career Guidance</Link>
    <Link href="Contactus" className="hover:text-[#00add0]">Contact Us</Link>
    <Link href="login" className="hover:text-[#00add0]">Login/Signup</Link>
  {/* <button className="px-3 py-1 rounded-full bg-[#444] hover:bg-[#555]">
    <Image src="" alt="Profile" width={20} height={20} />
  </button> */}
</div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative w-full min-h-[90vh] bg-black/80 flex flex-col items-center justify-center px-6 md:px-20">
        {/* Background */}
        <Image
          src="/image54.jpg"
          alt="Background"
          fill
          className="object-cover -z-10"
        />

        {/* Trusted Badge */}
        <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full mb-4">
          <Image src="/users1.png" alt="Avatar1" width={28} height={28} />
          <p className="text-white text-sm">Trusted by 3,000+ people</p>
        </div>

        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold max-w-3xl text-center leading-snug">
          The Future of Career Planning is here
        </h1>

        <p className="text-white/80 text-base md:text-lg mt-4 text-center max-w-xl">
          Navigate your future with expert insights, industry trends, and detailed career roadmaps.
        </p>

        {/* CTA */}
        <button className="mt-8 px-6 py-3 bg-[#0077b6] rounded-lg text-white font-semibold hover:bg-[#0096c7]">
          Get Started with your Career Path
        </button>

        {/* Satisfaction Box */}
        <div className="absolute top-[150px] right-[50px] bg-[#fffefc] shadow-lg rounded-2xl p-4 w-[260px] text-center">
          <div className="text-sm font-semibold bg-black text-white rounded-full px-3 py-1 inline-block mb-2">
            Satisfaction Rate 93.5%
          </div>
          <Image src="/youngManStudyingOnline.svg" alt="Satisfaction" width={120} height={120} className="mx-auto" />
          <p className="mt-2 text-sm font-medium text-[#000000cc]">
            1.2 Million Students already found their Career
          </p>
        </div>

        {/* Highlights */}
        <div className="absolute bottom-12 left-12 text-white">
          <p className="font-semibold text-2xl">Get Updates Live</p>
          <p className="mt-4 text-sm">Newsletter</p>
          <p className="text-lg">Latest Job Trends</p>
        </div>
        <div className="absolute bottom-12 right-12 text-white text-right">
          <p className="text-sm">Achievements</p>
          <p className="text-lg">Read our Success Stories</p>
        </div>
      </section>

      {/* ================= SKILLS SECTION ================= */}
      <section className="py-20 px-4 md:px-12 lg:px-24 bg-[#ebfcff]">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-[#000000cc]">
            Discover and Build In-Demand Career Skills
          </h2>
          <p className="text-[#00000099] mt-4 text-base md:text-lg italic">
            <span className="font-semibold">Enhance Your </span>
            <span className="font-bold">Potential </span>
            <span className="font-semibold">Through </span>
            <span className="font-bold">Skill Development</span>
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* CARD 1 */}
          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-6">
            <Image
              src="/fro_bac.png"
              alt="Frontend backend"
              width={250}
              height={200}
              className="object-contain"
            />
            <div className="flex-1">
              <p className="text-[#00add0] font-semibold">Let’s see what we got</p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#000000cc] mt-2">
                Explore Relevant Career Skills
              </h3>
              <p className="text-[#00000099] mt-4 text-sm md:text-base">
                In today’s dynamic job market, acquiring the right skills is key
                to staying competitive. This section helps you identify and develop essential skills across industries.
              </p>
              <span className="inline-block mt-4 px-4 py-1 text-green-600 border border-green-600 rounded-md text-sm font-semibold">
                Updated
              </span>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-6">
            <Image
              src="/lettering.png"
              alt="Skill illustration"
              width={250}
              height={200}
              className="object-contain"
            />
            <div className="flex-1">
              <p className="text-[#00add0] font-semibold">Transform with Skill Training</p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#000000cc] mt-2">
                Unlock Growth Through Skill Development Opportunities
              </h3>
              <p className="text-[#00000099] mt-4 text-sm md:text-base">
                Build your expertise through targeted skill training. Unlock opportunities and shape your future success.
              </p>
              <span className="inline-block mt-4 px-4 py-1 text-green-600 border border-green-600 rounded-md text-sm font-semibold">
                Updated
              </span>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="bg-white rounded-2xl shadow p-8 flex flex-col md:flex-row items-center gap-6 lg:col-span-2">
            <Image
              src="/db.png"
              alt="Database illustration"
              width={250}
              height={200}
              className="object-contain"
            />
            <div className="flex-1">
              <p className="text-[#00add0] font-semibold">Enhance your Knowledge with</p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#000000cc] mt-2">
                Access Comprehensive Educational Resources
              </h3>
              <p className="text-[#00000099] mt-4 text-sm md:text-base">
                Explore a wide range of learning materials, tools, and guides to enhance your knowledge. From study aids to expert articles, these resources are designed to support your academic and personal growth.
              </p>
              <span className="inline-block mt-4 px-4 py-1 text-green-600 border border-green-600 rounded-md text-sm font-semibold">
                Updated
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <div className="flex justify-center my-20">
        <button className="px-8 py-4 rounded-xl bg-[#0077b6] text-white text-xl font-bold hover:bg-[#0096c7]">
          Get Started
        </button>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#0077b6] text-white py-12 px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg font-semibold">Call Our helpline</p>
            <p className="mt-1 text-sm">Got career-related questions? Talk to our experts.</p>
            <p className="text-lg font-bold mt-2">+91 9876543210</p>
          </div>
          <div className="md:text-right">
            <p className="text-xl font-semibold">Contact Us</p>
            <p>9, stamp colony</p>
            <p>Chennai - 987 002</p>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-6">
          <Image src="/letter.png" alt="Mail" width={24} height={24} />
          <a href="mailto:stamp@gmail.com" className="underline">
            stamp@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
};
