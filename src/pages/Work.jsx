import React, { useState } from "react";
import { useTheme } from "../context/Theme/ThemeContext";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const Work = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const textSecondary = isDark ? "text-blue-400" : "text-blue-600";
  const cardBg = isDark
    ? "bg-blue-950 hover:bg-blue-900/50"
    : "bg-blue-50 hover:bg-blue-100";
  const borderColor = isDark ? "border-blue-900/40" : "border-blue-100";

 
  const projects = [
    {
      title: "Awwwards UI Clone",
      desc: "A pixel-perfect clone of an Awwwards-winning site featuring complex scroll-triggered animations and smooth parallax effects.",
      img: "./awwwards.png", 
      live: "https://ashishbtech.github.io/cyberfiction-clone/", 
      git: "#", 
      tech: ["Vanilla JS", "GSAP", "Locomotive Scroll"],
    },
    {
      title: "GTA VI UI Clone",
      desc: "A responsive GTA VI-inspired landing page with cinematic animations, smooth scrolling effects, and modern interactive UI elements, delivering an engaging Rockstar-style web experience.",
      img: "./gtavi.png", 
      live: "https://gta-vi-react-landing.vercel.app/",
      git: "#",
      tech: ["React", "GSAP", "Locomotive Scroll", "Tailwind"],
    },
    {
      title: "Prabhas Tribute",
      desc: "Created as a tribute by a devoted Darling fan, this responsive website celebrates Prabhas's inspiring career, blockbuster films, and lasting impact on Indian cinema.",
      img: "./prabhas.png", 
      live: "https://prabhas-darling-tribute.netlify.app/",
      git: "#",
      tech: ["JavaScript", "GSAP", "HTML/CSS"],
    },
    {
      title: "Shinobi Legends UI",
      desc: "A Naruto-inspired interactive landing page featuring smooth animations, immersive visuals, and modern UI effects.",
      img: "./shinobi.png", 
      live: "https://shinobi-legends-ui.netlify.app/",
      git: "#",
      tech: ["JS", "SHERY JS", "GSAP"],
    },
    {
      title: "Anime Discovery Hub",
      desc: "A sleek, responsive frontend application utilizing the Jikan API to allow users to search, filter, and discover anime and manga data.",
      img: "./coming.jpg", 
      live: "#",
      git: "#",
      tech: ["React", "Jikan API", "Framer Motion"],
    },
    {
      title: "Cinephile Tracker",
      desc: "A movie tracking interface built using the TMDB API, inspired by Letterboxd's clean design. Users can search and view film details.",
      img: "./coming.jpg", 
      live: "#",
      git: "#",
      tech: ["JavaScript", "TMDB API", "HTML/CSS"],
    }
  ];

  return (
    <div
      className={`${containerBg} min-h-screen py-20 transition-colors duration-300 relative overflow-hidden`}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark
            ? "bg-gradient-to-br from-blue-950/10 via-transparent to-black/30"
            : "bg-gradient-to-br from-blue-50/50 via-transparent to-blue-100/20"
        }`}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            My{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`rounded-2xl border ${borderColor} shadow-xl overflow-hidden transition-all duration-500 transform ${
                hoveredIndex === index
                  ? "scale-[1.02] -translate-y-2 shadow-2xl"
                  : "hover:-translate-y-1"
              } ${cardBg} group relative`}
            >
              <div className="relative h-64 overflow-hidden bg-gradient-to-b from-blue-500/10 to-transparent">
                <img
                  src={project.img}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredIndex === index ? "scale-110" : "scale-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    hoveredIndex === index
                      ? "bg-black/40 opacity-100"
                      : "bg-black/0 opacity-0"
                  }`}
                ></div>
              </div>

              <div className="p-6 flex flex-col justify-between h-[280px]">
                <div>
                  <h3
                    className={`text-2xl font-bold mb-3 transition-colors duration-300 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${textPrimary}`}>
                    {project.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4 mt-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all duration-300 ${
                        isDark
                          ? "bg-blue-900/50 text-blue-300 border border-blue-700/50"
                          : "bg-blue-100 text-blue-700 border border-blue-200"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 transform ${
                      hoveredIndex === index ? "scale-105" : "scale-100"
                    } ${
                      isDark
                        ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/50"
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/30"
                    }`}
                  >
                    <FaExternalLinkAlt className="text-sm" /> Live
                  </a>
                  <a
                    href={project.git}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold border-2 transition-all duration-300 transform ${
                      hoveredIndex === index ? "scale-105" : "scale-100"
                    } ${
                      isDark
                        ? "border-blue-400 text-blue-400 hover:bg-blue-950/50 hover:border-blue-300"
                        : "border-blue-600 text-blue-600 hover:bg-blue-50 hover:border-blue-700"
                    }`}
                  >
                    <FaGithub className="text-sm" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;