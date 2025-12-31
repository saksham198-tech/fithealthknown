import React from "react";
import {
  Dumbbell,
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapIcon,
  ArrowUpRightFromCircleIcon,
  PlusIcon
} from "lucide-react";
import CountUp from "../components/CountUp";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 font-sans overflow-x-hidden">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-700 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">ABOUT US</h1>
          <p className="text-lg md:text-xl text-gray-200">
            Smarter Nutrition. Stronger Results. Powered by AI.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <img
          src="https://th.bing.com/th/id/OIP.AQDvSr9opDFolYeJJJ7cAwHaE8"
          className="rounded-2xl shadow-lg w-full"
          alt="about"
        />
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Smarter Nutrition for Stronger Results
          </h2>
          <p className="text-lg text-gray-700 font-semibold">
            At Eat Healthy, we blend artificial intelligence with fitness science
            to help bodybuilders achieve their goals smarter and faster. Our
            platform analyzes your body type, health stats, and training
            intensity to create a personalized diet plan that fuels performance.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <p className="font-semibold text-gray-700 mb-4">
              Our mission is to harness artificial intelligence to simplify and
              elevate the bodybuilding journey.
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Personalized diet & nutrition plans</li>
              <li>Real-time health monitoring</li>
              <li>AI-guided ingredient & meal generation</li>
              <li>Interactive fitness guidance</li>
            </ul>
          </div>
          <img
            src="aboutimage.png"
            className="rounded-xl shadow-lg w-full"
            alt="mission"
          />
        </div>
      </section>

      {/* VISION */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <img
            src="https://www.wtfgyms.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FmemberGoal2.463e9531.webp&w=1920&q=75"
            className="rounded-xl shadow-lg w-full"
            alt="vision"
          />
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
            <p className="text-lg font-semibold text-gray-700">
              To revolutionize bodybuilding and fitness through intelligent
              nutrition — empowering athletes with the perfect blend of science,
              technology, and self-awareness.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {["Team Members", "Customers", "People Likes", "Reviews"].map((label) => (
            <div
              key={label}
              className="bg-gray-100 rounded-xl shadow-lg p-6 flex flex-col items-center"
            >
              <div className="flex items-center">
                <CountUp from={0} to={100} duration={2} className="text-4xl font-bold" />
                <PlusIcon />
              </div>
              <p className="mt-2 font-semibold">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-10">
          Our Team Members
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {["ABC", "PQR", "XYZ"].map((name) => (
            <div
              key={name}
              className="bg-white shadow-lg rounded-xl p-6 text-center hover:scale-105 transition"
            >
              <img
                src="https://as2.ftcdn.net/v2/jpg/05/89/93/27/1000_F_589932782_vQAEAZhHnq1QCGu5ikwrYaQD0Mmurm0N.jpg"
                className="w-32 h-32 mx-auto rounded-lg"
                alt="team"
              />
              <h3 className="text-2xl font-semibold mt-4">{name}</h3>
              <p className="text-gray-600">CEO & Co-founder</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-700 text-white py-12 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-3xl font-bold">Have any questions?</h2>
          <button
            onClick={() => navigate("/contact")}
            className="flex items-center gap-2 bg-white text-red-700 px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
          >
            Contact Us <ArrowUpRightFromCircleIcon />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
          <div>
            <div className="flex items-center gap-3 text-2xl font-bold">
              <Dumbbell className="text-green-500" />
              Eat<span className="text-green-500">Healthy</span>
            </div>
            <div className="flex gap-4 mt-4 text-green-500">
              <Facebook />
              <Instagram />
              <Linkedin />
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-3">Contact</h3>
            <p className="flex gap-2"><Phone /> +9682256943</p>
            <p className="flex gap-2"><Mail /> XYZ@gmail.com</p>
            <p className="flex gap-2"><MapIcon /> Lucknow, India</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default About;
