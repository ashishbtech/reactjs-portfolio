import React from "react";
import { useTheme } from "../context/Theme/ThemeContext";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <footer
      className={`${
        isDark ? "bg-black border-blue-900/40" : "bg-white border-blue-100"
      } border-t transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h3
            className={`text-lg font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent`}
          >
            Ashish Kushwaha
          </h3>

          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com/ashish_a15"
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                isDark ? "text-gray-400 hover:text-pink-500" : "text-gray-600 hover:text-pink-600"
              } transition-colors duration-300 flex items-center justify-center`}
              title="Instagram"
            >
              <FaInstagram size={22} />
            </a>
            <a
              href="https://linkedin.com/in/ashisha15"
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                isDark ? "text-gray-400 hover:text-blue-500" : "text-gray-600 hover:text-blue-600"
              } transition-colors duration-300 flex items-center justify-center`}
              title="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://twitter.com/ashish_a15"
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                isDark ? "text-gray-400 hover:text-blue-400" : "text-gray-600 hover:text-blue-400"
              } transition-colors duration-300 flex items-center justify-center`}
              title="X (Twitter)"
            >
              <FaTwitter size={22} />
            </a>
          </div>

          <p
            className={`${isDark ? "text-gray-500" : "text-gray-600"} text-sm`}
          >
            © {new Date().getFullYear()} Ashish Kushwaha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;