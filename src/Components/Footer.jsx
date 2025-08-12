import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaGlobe
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#141414] text-gray-400 px-6 md:px-16 py-10 mt-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Social Icons */}
        <div className="flex gap-6 mb-8">
          {[
            { icon: <FaFacebookF />, link: "#" },
            { icon: <FaInstagram />, link: "#" },
            { icon: <FaTwitter />, link: "#" },
            { icon: <FaYoutube />, link: "#" },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.link}
              className="hover:text-white transition-colors duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm mb-8">
          {[
            "Audio Description",
            "Help Centre",
            "Gift Cards",
            "Media Centre",
            "Investor Relations",
            "Jobs",
            "Terms of Use",
            "Privacy",
            "Legal Notices",
            "Cookie Preferences",
            "Corporate Information",
            "Contact Us",
          ].map((link, idx) => (
            <a
              key={idx}
              href="#"
              className="hover:underline hover:text-white transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-2 border border-gray-500 px-3 py-1 rounded hover:border-white transition-colors duration-300 w-fit">
            <FaGlobe className="text-white" />
            <select
              className="bg-transparent outline-none text-sm text-white"
              defaultValue="English"
            >
              <option className="bg-black">English</option>
              <option className="bg-black">हिन्दी</option>
            </select>
          </div>

          {/* Service Code */}
          <button className="border border-gray-500 px-3 py-1 text-sm hover:text-white hover:border-white transition-colors duration-300 w-fit">
            Service Code
          </button>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-500 mt-6">
          &copy; {new Date().getFullYear()} Niftix, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
