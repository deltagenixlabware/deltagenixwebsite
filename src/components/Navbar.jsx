// src/components/Navbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, X, Menu, FileText } from "lucide-react";
import icon from "../assets/images/icon.png";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        closeMobileMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <div>
      <nav className="bg-white fixed shadow-md top-0 z-50 w-full">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="flex items-center"
              >
                <div className="rounded-lg flex items-center justify-center mr-2 ">
                  <img
                    src={icon}
                    alt="Logo"
                    className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain"
                  />
                </div>

                <span className="text-blue-600 font-bold text-lg lg:text-xl">
                  DELTAGENIX LABWARE
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              <Link
                to="/"
                className="relative text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium group"
              >
                Home
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>

              <Link
                to="/products"
                className="relative text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium group"
              >
                Products
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>

              {/* Certificates Link - Added between Products and About Us */}
              <Link
                to="/certificates"
                className="relative text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium group flex items-center"
              >
                Certificates
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>

              <Link
                to="/about"
                className="relative text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium group"
              >
                About Us
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>

              <Link
                to="/contact"
                className="relative text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium group"
              >
                Contact
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown menu - slides from RIGHT */}
      <div
        ref={mobileMenuRef}
        className={`fixed inset-0 z-40 md:hidden transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          className={`fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={closeMobileMenu}
          aria-hidden="true"
        ></div>

        {/* Menu panel - positioned to the right */}
        <div className="relative flex flex-col ml-auto w-4/5 max-w-sm h-full bg-white shadow-xl overflow-y-auto">
          {/* Header with logo and close button - matches navbar */}
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center">
              <div className="rounded-lg flex items-center justify-center mr-2 bg-blue-100 p-2">
                <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-lg">
                  DL
                </div>
              </div>
              <span className="text-blue-600 font-bold">
                DELTAGENIX LABWARE
              </span>
            </div>
            <button
              onClick={closeMobileMenu}
              className="p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation links */}
          <nav className="flex-1 space-y-1">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md font-medium transition-colors duration-200 mx-2"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={closeMobileMenu}
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md font-medium transition-colors duration-200 mx-2"
            >
              Products
            </Link>
            
            {/* Certificates Link - Added between Products and About Us */}
            <Link
              to="/certificates"
              onClick={closeMobileMenu}
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md font-medium transition-colors duration-200 mx-2"
            >
              
              Certificates
            </Link>
            
            <Link
              to="/about"
              onClick={closeMobileMenu}
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md font-medium transition-colors duration-200 mx-2"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md font-medium transition-colors duration-200 mx-2"
            >
              Contact
            </Link>
          </nav>

          {/* Call / Email section */}
          <div className="border-t border-gray-200 px-2 py-6 space-y-4 bg-blue-50">
            <div className="px-4 text-sm font-medium text-gray-500 mb-2">
              CONTACT US
            </div>
            <a
              href="tel:+91 9999331129"
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 font-medium rounded-md hover:bg-blue-100 transition-colors duration-200 mx-2"
            >
              <Phone size={20} className="text-blue-500" />
              <span>Call Us</span>
            </a>
            <a
              href="mailto:deltagenixlabware@gmail.com"
              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 font-medium rounded-md hover:bg-blue-100 transition-colors duration-200 mx-2"
            >
              <Mail size={20} className="text-blue-500" />
              <span>Write To Us</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;