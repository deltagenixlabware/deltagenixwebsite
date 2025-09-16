// src/components/Certificates.js
import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { HiArrowsExpand } from "react-icons/hi"; // better fullscreen icon

const Certificates = () => {
  const [fullscreenCert, setFullscreenCert] = useState(null);

  const certificates = [
    {
      title: "GST Certificate",
      folder: "gst",
      images: ["gst1.jpg", "gst2.jpg", "gst3.jpg"],
    },
    {
      title: "Udyam Registration Certificate",
      folder: "udyam",
      images: ["udyam1.jpg", "udyam2.jpg", "udyam3.jpg", "udyam4.jpg"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 ">
      <div className=" pt-16 mx-auto">
        <div className="text-center bg-blue-50  py-10 sm:py-12 md:py-16 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our Certifications
          </h1>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Explore our globally recognized certifications that reflect our commitment to quality, safety, and compliance
          </p>
        </div>
        <div className="space-y-20 md:py-20 py-10 px-4 sm:px-6 lg:px-28">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-700">
                  {cert.title}
                </h2>
                <button
                  onClick={() => setFullscreenCert(cert)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <HiArrowsExpand size={20} />
                </button>
              </div>

              {/* Scrollable images (normal view) */}
              <div className="h-[390px] md:h-[500px] overflow-y-auto p-4 bg-gray-50">
                {cert.images.map((img, i) => (
                  <img
                    key={i}
                    src={`/${cert.folder}/${img}`}
                    alt={`${cert.title} ${i + 1}`}
                    className="w-full mb-4 rounded-lg shadow object-contain"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      {fullscreenCert && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-50 overflow-y-auto">
  <div className="w-full max-w-5xl mx-auto p-6">
    {/* Header with title + close button */}
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-xl font-bold text-white">
        {fullscreenCert.title}
      </h2>
      <button
        className="text-white text-3xl hover:text-gray-300"
        onClick={() => setFullscreenCert(null)}
      >
        <FaTimes />
      </button>
    </div>

    {/* Images */}
    <div className="flex flex-col">
      {fullscreenCert.images.map((img, i) => (
        <div
          key={i}
          className="w-full flex items-center justify-center mb-6"
        >
          <img
            src={`/${fullscreenCert.folder}/${img}`}
            alt={`${fullscreenCert.title} ${i + 1}`}
            className="
              w-full rounded-lg shadow-lg object-contain 
              md:max-h-[90vh] 
              md:h-auto
            "
          />
        </div>
      ))}
    </div>
  </div>
</div>

      )}
    </div>
  );
};

export default Certificates;
