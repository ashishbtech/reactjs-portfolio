import React from "react";
import {
  Mail,
  GraduationCap,
  MessageCircle,
  User,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaFilm } from "react-icons/fa";
import { useTheme } from "../context/Theme/ThemeContext";

const Connect = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const contacts = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "ashishbtech.cs@gmail.com", 
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      label: "Education",
      value: "1st Year B.Tech CSE",
    },
  ];

  const socials = [
    {
      icon: <FaGithub className="w-5 h-5" />,
      label: "GitHub",
      link: "https://github.com/ashishbtech", 
    },
    {
      icon: <FaLinkedin className="w-5 h-5" />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/ashisha15",
    },
    {
      icon: <FaInstagram className="w-5 h-5" />,
      label: "Instagram",
      link: "https://instagram.com/ashish_a15",
    },
    {
      icon: <FaTwitter className="w-5 h-5" />,
      label: "X",
      link: "https://x.com/ashish_a15",
    },
    {
      icon: <FaFilm className="w-5 h-5" />,
      label: "Letterboxd",
      link: "https://letterboxd.com/ashish_a15", 
    },
  ];

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 py-12 pt-24 transition-colors duration-500 ${
        isDark
          ? "bg-black text-gray-300"
          : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-gray-700"
      }`}
    >
      <div
        className={`max-w-4xl w-full rounded-3xl p-8 backdrop-blur-sm shadow-2xl border transition-all duration-500 ${
          isDark
            ? "bg-blue-950/40 border-blue-900/40"
            : "bg-white/90 border-blue-100"
        }`}
      >
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-1">
              <div
                className={`w-full h-full rounded-2xl flex items-center justify-center overflow-hidden ${
                  isDark ? "bg-black" : "bg-white"
                }`}
              >
                <User className="w-16 h-16 text-blue-600" />
                <img
                  src="./aka15.png"
                  alt="Ashish Kushwaha"
                  className="absolute inset-0 object-cover w-full h-full rounded-2xl opacity-90"
                />
              </div>
            </div>
          </div>

          <h1
            className={`text-4xl font-bold mb-3 text-center leading-tight ${
              isDark ? "text-gray-200" : "text-gray-800"
            }`}
          >
            Connect with{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Ashish Kushwaha
            </span>
          </h1>

          <p
            className={`text-lg font-medium ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Frontend Developer & Problem Solver
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {contacts.map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-500 cursor-pointer border ${
                isDark
                  ? "bg-blue-950/40 border-blue-900/40 hover:bg-blue-950"
                  : "bg-white/80 border-blue-100 hover:bg-blue-50"
              } hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="text-blue-600">{item.icon}</div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </p>
                <p
                  className={`font-semibold text-lg ${
                    isDark ? "text-gray-200" : "text-gray-800"
                  }`}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <h2
          className={`text-2xl font-semibold mb-6 text-center ${
            isDark ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Find Me On
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {socials.map((social, i) => (
            <a
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-3 rounded-xl px-4 py-4 border transition-all duration-500 group hover:-translate-y-1 ${
                isDark
                  ? "bg-blue-950/40 border-blue-900/40 hover:bg-blue-950 hover:text-blue-400"
                  : "bg-white/80 border-blue-100 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <div className="group-hover:scale-125 transition-transform duration-300">
                {social.icon}
              </div>
              <span className="font-medium">{social.label}</span>
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center mt-10">
          <a
            href="mailto:ashish_a15@gmail.com"
            className={`px-10 py-4 rounded-xl font-semibold shadow-lg transition-all duration-500 text-center inline-flex items-center ${
              isDark
                ? "bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1"
                : "bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1"
            }`}
          >
            <Mail className="inline w-5 h-5 mr-3" />
            Send me an Email
          </a>
        </div>
      </div>
    </div>
  );
};

export default Connect;