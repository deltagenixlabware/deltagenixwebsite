// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import icon from "../assets/images/icon.png";
import { FaFacebookF } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { FaTwitter } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { IoMailSharp } from "react-icons/io5";
import { IoIosDocument } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info & Social */}
          <div className="lg:col-span-1">
            <div className="flex flex-col space-y-5 items-center md:items-start">
              <div className="flex gap-2 items-center">
                <div className="rounded-lg flex items-center justify-center mr-2">
                  <img
                    src={icon}
                    alt="Logo"
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-xl object-contain"
                  />
                </div>
                <span className="text-white font-bold text-lg sm:text-xl">
                  <p>DELTAGENIX</p>
                  <p>LABWARE</p>
                </span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base text-center md:text-left mb-6">
                Providing high-quality medical supplies to healthcare
                professionals and patients since 2005.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://www.instagram.com/deltagenix_labware?igsh=MWxvNHU0eHRtNmE4cA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <AiFillInstagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                  aria-label="Twitter"
                >
                  <FaTwitter className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-8 md:mt-0">
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4 text-center md:text-left">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li className="text-center md:text-left">
                <Link
                  to="/"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li className="text-center md:text-left">
                <Link
                  to="/products"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Products
                </Link>
              </li>
              {/* New Certificates Link */}
              <li className="text-center md:text-left">
                <Link
                  to="/certificates"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Certificates
                </Link>
              </li>
              <li className="text-center md:text-left">
                <Link
                  to="/about"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li className="text-center md:text-left">
                <Link
                  to="/contact"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="mt-8 md:mt-0">
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4 text-center md:text-left">
              Support
            </h3>
            <ul className="space-y-3">
              <li className="text-center md:text-left">
                <a
                  href="#"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  FAQ
                </a>
              </li>
              <li className="text-center md:text-left">
                <a
                  href="#"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Shipping
                </a>
              </li>
              <li className="text-center md:text-left">
                <a
                  href="#"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Returns
                </a>
              </li>
              <li className="text-center md:text-left">
                <a
                  href="#"
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="mt-8 md:mt-0">
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4 text-center md:text-left">
              Contact Info
            </h3>
            <ul className="space-y-5">
              <li className="flex flex-col sm:flex-row items-center md:items-start">
                <div className="flex items-center justify-center md:justify-start mb-1 sm:mb-0">
                  <FaLocationDot className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300 mr-2 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-300 text-center md:text-left">
                    House no. 877, gali no.11 samaipur delhi-110042
                  </span>
                </div>
              </li>
              <li className="flex justify-center md:justify-start">
                <FaPhone className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300 mr-2 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-gray-300">
                  +91 9999331129
                </span>
              </li>
              <li className="flex justify-center md:justify-start">
                <IoMailSharp className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300 mr-2 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-gray-300 break-all">
                  deltagenixlabware@gmail.com
                </span>
              </li>
              <li className="flex justify-center md:justify-start">
                <IoIosDocument className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300 mr-2 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-gray-300">
                  07BZEPK0127L1ZG
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-gray-700 pt-6">
          <p className="text-xs sm:text-sm text-gray-300 text-center">
            &copy; 2023 DELTAGENIX LABWARE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
