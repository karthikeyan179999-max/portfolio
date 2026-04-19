import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedin,
  FaSun,
  FaMoon,
  FaDownload,
  FaCertificate,
  FaBriefcase,
  FaCode,
  FaInstagram,
} from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function App() {
  const [dark, setDark] = useState(true);

  const cardStyle =
    "p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 hover:scale-105 hover:shadow-cyan-500/30 hover:shadow-2xl transition duration-300";

  const skills = [
    { name: "Java", level: 85 },
    { name: "Python", level: 80 },
    { name: "JavaScript", level: 75 },
    { name: "MySQL", level: 70 },
    { name: "HTML/CSS", level: 90 },
  ];

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className={dark ? "dark bg-black text-white relative overflow-x-hidden" : "bg-white text-black relative overflow-x-hidden"}>

      {/* NAVBAR (No Background Animation) */}
      <nav className="flex justify-between items-center p-6 backdrop-blur-lg bg-black/40 sticky top-0 z-50">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Karthikeyan B
        </h1>

        <div className="flex gap-6 items-center">
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#internships" className="hover:text-cyan-400">Internships</a>
          <a href="#certifications" className="hover:text-cyan-400">Certifications</a>
          <a href="#profiles" className="hover:text-cyan-400">Profiles</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
          <button onClick={() => setDark(!dark)}>
            {dark ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </nav>

      {/* Animated Particle Background Sections */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "transparent" },
          particles: {
            number: { value: 70 },
            size: { value: 2 },
            move: { enable: true, speed: 1 },
            opacity: { value: 0.5 },
            links: { enable: true, distance: 120, color: "#00ffff", opacity: 0.3, width: 1 },
          },
        }}
        className="absolute inset-0 -z-10 top-[80px]"
      />

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
        >
          <Typewriter
            words={[
              "Full Stack Developer",
              "AI Engineer",
              "Cloud & Cybersecurity Enthusiast",
              "Problem Solver",
            ]}
            loop
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={40}
          />
        </motion.h2>

        <p className="mt-6 max-w-xl text-gray-400">
          Final Year IT Student building intelligent, secure, scalable systems using AI, Cloud & Cybersecurity.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex gap-8 mt-10 text-3xl">
          <a href="https://www.linkedin.com/in/karthikeyan-b-138263293" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-cyan-400 hover:scale-125 transition" />
          </a>
          <a href="https://github.com/karthikeyan179999-max" target="_blank" rel="noopener noreferrer">
            <FaGithub className="hover:text-white hover:scale-125 transition" />
          </a>
          <a href="https://leetcode.com/u/Karthikeyan_b18/" target="_blank" rel="noopener noreferrer">
            <SiLeetcode className="hover:text-yellow-400 hover:scale-125 transition" />
          </a>
          <a href="https://www.hackerrank.com/profile/karthikeyan17992" target="_blank" rel="noopener noreferrer">
            <SiHackerrank className="hover:text-green-500 hover:scale-125 transition text-3xl" />
          </a>
          <a href="https://www.instagram.com/karthikeyan.b18?utm_source=qr&igsh=OG5meWI2bjJlczk5" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-pink-500 hover:scale-125 transition" />
          </a>
        </div>

        <a href="/resume.pdf" className="mt-10 flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full hover:scale-105 transition">
          <FaDownload /> Download Resume
        </a>
      </section>

      {/* SKILLS */}
      <section className="py-20 px-6 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-12">Technical Skills</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 h-3 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-6 text-center bg-black/40 relative z-10">
        <h2 className="text-4xl font-bold mb-12 flex justify-center gap-3"><FaCode /> Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[ 
            { title: "Obstacle Avoiding Robot", desc: "Arduino-based autonomous robot with real-time obstacle detection." },
            { title: "SCAMGUARD", desc: "Browser extension detecting phishing & malicious websites." },
            { title: "AI Chatbot Interviewer", desc: "AI interview simulator using NLP to analyze answers and generate feedback." },
          ].map((project, index) => (
            <motion.div key={index} whileHover={{ scale: 1.05 }} className={cardStyle}>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-4 text-gray-300">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CODING PROFILES */}
      <section id="profiles" className="py-20 px-6 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-12">Coding Profiles</h2>
        <div className="flex justify-center gap-10">
          <a href="https://leetcode.com/u/Karthikeyan_b18/" target="_blank" rel="noopener noreferrer" className={cardStyle}>
            <SiLeetcode className="text-4xl text-yellow-400 mx-auto mb-4" />
            <p>LeetCode</p>
          </a>
          <a href="https://github.com/karthikeyan179999-max" target="_blank" rel="noopener noreferrer" className={cardStyle}>
            <FaGithub className="text-4xl mx-auto mb-4" />
            <p>GitHub</p>
          </a>
          <a href="https://www.hackerrank.com/profile/karthikeyan17992" target="_blank" rel="noopener noreferrer" className={cardStyle}>
            <SiHackerrank className="text-4xl text-green-500 mx-auto mb-4" />
            <p>HackerRank</p>
          </a>
        </div>
      </section>

      {/* INTERNSHIPS */}
      <section id="internships" className="py-20 px-6 text-center bg-black/40 relative z-10">
        <h2 className="text-4xl font-bold mb-12 flex justify-center gap-3"><FaBriefcase /> Internships</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[ 
            { org: "Codenatives", role: "Full Stack Development Intern" },
            { org: "NSIC", role: "Data Science & ML Intern" },
            { org: "DLK", role: "Python using Data Science" },
          ].map((item, index) => (
            <motion.div key={index} whileHover={{ scale: 1.05 }} className={cardStyle}>
              <h3 className="font-semibold">{item.org}</h3>
              <p className="text-gray-300 mt-2">{item.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-20 px-6 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-12 flex justify-center gap-3"><FaCertificate /> Certifications</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 text-left text-gray-300">
          {[ 
            "Oracle Certified Professional – Generative AI",
            "Cybersecurity Analysis & Design – NASSCOM",
            "Microsoft Azure AI",
            "Microsoft Security Copilot SC-200",
            "AWS Generative AI",
            "AWS Cloud 101",
            "AWS Machine Learning",
            "WordPress Project – Coursera",
            "Investment Risk Management – Coursera",
            "VBYLD 2026 – MYBharat",
          ].map((cert, index) => (
            <div key={index} className={cardStyle}>{cert}</div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
        <p>Email: karthikeyan179999@gmail.com</p>
        <p>Location: Tamil Nadu, India</p>
        <div className="flex justify-center gap-6 mt-6 text-2xl">
          <a href="https://www.instagram.com/karthikeyan.b18?utm_source=qr&igsh=OG5meWI2bjJlczk5" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-pink-500 hover:scale-125 transition" />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 text-gray-500 relative z-10">
        © 2026 Karthikeyan B | Elite Developer Portfolio
      </footer>
    </div>
  );
}

export default App;