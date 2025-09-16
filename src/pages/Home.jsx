// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";

// Import your local images
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";

// Import mobile versions of your images (you'll need to create these)
import img1Mobile from "../assets/images/img1-mobile.jpg";
import img2Mobile from "../assets/images/img2-mobile.jpg";
import img3Mobile from "../assets/images/img3-mobile.jpg";
import img4Mobile from "../assets/images/img4-mobile.jpg";

// Image Modal Component
const ImageModal = ({ imageUrl, altText, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="relative max-w-4xl max-h-full w-full h-full flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white bg-red-600 hover:bg-red-700 rounded-full p-2 transition-colors"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src={imageUrl}
            alt={altText}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

// Product Card Component (same as in Products page)
const ProductCard = ({ product }) => {
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const handleImageClick = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleWhatsAppClick = () => {
    const message = `Hello! I'm interested in your product: ${product.name} (${product.category}). Could you please provide more information?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919999331129?text=${encodedMessage}`, "_blank");
  };

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex flex-col h-full border border-gray-200">
        {/* Image container with fixed aspect ratio */}
        <div
          className="relative bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center cursor-pointer group"
          onClick={handleImageClick}
          style={{ aspectRatio: "1/1" }}
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}
          <div className="relative w-4/5 h-4/5 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className={`max-h-full max-w-full object-contain z-20 transition-opacity duration-300 ${
                loading ? "opacity-0" : "opacity-100"
              }`}
              onLoad={() => setLoading(false)}
              onError={() => setLoading(false)}
            />
          </div>

          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 opacity-0 group-hover:opacity-100">
            <span className="text-white text-sm font-medium bg-black bg-opacity-50 px-3 py-1 rounded-lg">
              Click to enlarge
            </span>
          </div>
        </div>

        <div className="p-3 sm:p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-lg font-semibold text-gray-900 line-clamp-2 flex-1 mr-2">
              {product.name}
            </h2>
            <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded whitespace-nowrap ml-2">
              {product.category}
            </span>
          </div>

          <p className="text-sm text-gray-600 mb-3 ">{product.description}</p>

          <div className="mt-auto pt-2">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs text-gray-500 block">Price</span>
                <span className="text-xl font-bold text-blue-700">
                  {product.mrp}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-500 block">Content</span>
                <span className="text-xl font-medium text-gray-700">
                  {product.netContent}
                </span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppClick}
              className="w-full  bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 font-medium flex items-center justify-center group text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-3"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.864 3.488" />
              </svg>
              Send Enquiry
            </button>
          </div>
        </div>
      </div>

      <ImageModal
        imageUrl={product.image}
        altText={product.name}
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [popularProducts, setPopularProducts] = useState([]);

  // Handle window resize to update isMobile state
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // IndiaMART URL
  const indiaMARTUrl = "https://IndiaMART.in/ADd1eb1b";

  // Handle IndiaMART button click
  const handleIndiaMARTClick = () => {
    window.open(indiaMARTUrl, '_blank', 'noopener,noreferrer');
  };

  // Slideshow images - using different images for mobile and desktop
  const slides = [
    {
      image: isMobile ? img1Mobile : img1,
      mobileImage: img1Mobile,
      desktopImage: img1,
      title: "Quality Medical Supplies",
      subtitle: "For Healthcare Professionals",
    },
    {
      image: isMobile ? img2Mobile : img2,
      mobileImage: img2Mobile,
      desktopImage: img2,
      title: "Advanced Medical Equipment",
      subtitle: "State-of-the-art technology",
    },
    {
      image: isMobile ? img3Mobile : img3,
      mobileImage: img3Mobile,
      desktopImage: img3,
      title: "Trusted by Professionals",
      subtitle: "Serving healthcare since 2005",
    },
    {
      image: isMobile ? img4Mobile : img4,
      mobileImage: img4Mobile,
      desktopImage: img4,
      title: "Emergency Medical Supplies",
      subtitle: "When every second counts",
    },
  ];

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearTimeout(timer);
  }, [currentSlide, slides.length]);

  // Your products array
  const products = [
    {
      id: 1,
      name: "BASIC FUSCHIN",
      mrp: "₹120",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338960/Picsart_25-09-03_13-44-11-653_xufhdn.png",
      description:
        "Versatile red dye used in various staining procedures including Gram and Ziehl-Neelsen. Provides intense nuclear staining and is essential for many histological techniques.",
    },
    {
      id: 2,
      name: "ACETIC ACID(GLACIAL) 99.5%",
      mrp: "₹175",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338953/Picsart_25-09-03_13-33-38-885_hy2mpl.png",
      description:
        "High-purity concentrated acetic acid for laboratory procedures and reagent preparation. Used in staining techniques, DNA extraction, and various chemical reactions.",
    },
    {
      id: 3,
      name: "ACETONE PURE(99%)",
      mrp: "₹125",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338951/Picsart_25-09-03_13-42-24-376_kknusw.png",
      description:
        "High-grade solvent ideal for laboratory cleaning, dehydration, and extraction processes. Excellent for removing organic residues from glassware and equipment.",
    },
    {
      id: 4,
      name: "SAMPLE CONTAINER",
      mrp: "₹1.60-8.00",
      netContent: "30-100ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338945/Picsart_25-09-01_13-55-46-190_km2p63.jpg",
      description:
        "Durable 50ml containers ideal for collecting and transporting various laboratory specimens. Made from high-quality plastic with secure leak-proof caps to prevent contamination.",
    },
    {
      id: 5,
      name: "Storage Vials",
      mrp: "₹1.30",
      netContent: "2ml+3ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338945/Picsart_25-09-01_14-00-46-961_vltqws.jpg",
      description:
        "Versatile 5ml multipurpose vials for storing reagents, samples, and small quantities of materials. Made from high-quality glass or plastic with secure sealing caps.",
    },
    {
      id: 6,
      name: "Tourniquet Belt",
      mrp: "₹10-35",
      netContent: "N/A",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338942/Picsart_25-09-01_13-10-47-341_skyzlf.jpg",
      description:
        "Professional-grade tourniquet for venipuncture and intravenous procedures. Features quick-release mechanism and comfortable design for patient safety.",
    },
    {
      id: 7,
      name: "MICROCENTRIFUGE TUBE",
      mrp: "₹160-260",
      netContent: "0.5-2.0ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338935/Picsart_25-08-25_14-25-47-447_ez3twt.png",
      description:
        "High-quality 1.5ml microcentrifuge tubes for sample storage and centrifugation. Made from durable polypropylene with secure snap caps to prevent leakage.",
    },
    {
      id: 8,
      name: "DISPOSABLE ESR PIPETTE",
      mrp: "₹3.20",
      netContent: "Per piece",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338933/Picsart_25-08-25_14-29-03-843_hysp8c.jpg",
      description:
        "Precision-calibrated pipettes for erythrocyte sedimentation rate (ESR) testing. Disposable design eliminates cross-contamination and ensures accurate results.",
    },
    {
      id: 9,
      name: "HYDROMETER",
      mrp: "N/A",
      netContent: "N/A",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338930/Picsart_25-08-25_14-35-06-107_vuqov3.jpg",
      description:
        "Precision instrument for measuring the specific gravity or relative density of liquids. Calibrated for accuracy in urinalysis and other clinical laboratory applications.",
    },
    {
      id: 10,
      name: "MICROCENTRIFUGE TUBE",
      mrp: "₹260",
      netContent: "2.0ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338913/Picsart_25-08-25_14-12-34-110_pdmau9.png",
      description:
        "Larger capacity 2ml microcentrifuge tubes for increased sample volume requirements. Made from high-clarity polypropylene with secure sealing caps.",
    },
    {
      id: 11,
      name: "BOROSILICATE GLASS TEST TUBE(12X75mm)",
      mrp: "₹1.35",
      netContent: "Per piece",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338901/Picsart_25-08-16_14-12-06-407_w8bp9f.jpg",
      description:
        "High-quality borosilicate glass test tubes resistant to thermal shock and chemical corrosion. Ideal for heating, mixing, and storing samples in laboratory settings.",
    },
    {
      id: 12,
      name: "MICROPIPETTE TIPS",
      mrp: "₹90-120",
      netContent: "200-1000μl",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338900/Picsart_25-08-14_00-03-21-309_ihlzmv.jpg",
      description:
        "Sterile, aerosol-resistant pipette tips for precise liquid handling in laboratory procedures. Designed to fit standard micropipettes for accurate volume transfers.",
    },
    {
      id: 13,
      name: "GLASS TEST TUBES",
      mrp: "₹1.25-22.00",
      netContent: "10x75mm to 25x150mm",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338881/Picsart_25-08-16_13-56-57-885_ewsjtm.jpg",
      description:
        "Standard laboratory glass test tubes for various applications including mixing, heating, and culturing. Made from high-quality clear glass for excellent visibility of contents.",
    },
    {
      id: 14,
      name: "STERILE COTTON APPLICATOR",
      mrp: "₹0.40-3.50",
      netContent: "Per piece",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338881/Picsart_25-08-16_13-39-01-371_hz4b3k.jpg",
      description:
        "Individually packaged sterile cotton swabs for sample collection and application. Ideal for microbiology, cytology, and clinical specimen collection.",
    },
    {
      id: 15,
      name: "PASTEUR PIPETTE",
      mrp: "₹0.75-0.85",
      netContent: "1-3ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338880/Picsart_25-08-13_23-31-03-488_cyr6qt.png",
      description:
        "Disposable glass Pasteur pipettes for precise transfer of small liquid volumes. 1ml capacity with fine tip for accurate dispensing in various laboratory applications.",
    },
    {
      id: 16,
      name: "COTTON SWAB",
      mrp: "₹0.40-3.50",
      netContent: "Per piece",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338880/Picsart_25-08-16_13-34-06-846_rrgoyl.jpg",
      description:
        "Sterile cotton swabs with wooden handles for medical and laboratory applications. Ideal for sample collection, wound cleaning, and applying reagents.",
    },
    {
      id: 17,
      name: "PASTEUR PIPETTES",
      mrp: "₹0.85",
      netContent: "3ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338875/Picsart_25-08-14_14-03-57-283_rhyiyj.jpg",
      description:
        "Larger capacity 3ml Pasteur pipettes for transferring moderate liquid volumes. Made from clear glass with fine tapered tips for controlled dispensing.",
    },
    {
      id: 18,
      name: "MULTIPURPOSE VIALS",
      mrp: "₹1.30",
      netContent: "2ml+3ml",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338873/Picsart_25-08-14_13-58-35-316_pgosvn.png",
      description:
        "Versatile storage vials for reagents, samples, and small components. Available in various sizes with secure sealing caps to prevent evaporation and contamination.",
    },
    {
      id: 19,
      name: "Fillmed Nanosoft Microneedles",
      mrp: "₹0.45-0.47",
      netContent: "Per piece",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338873/Picsart_25-08-16_13-30-30-622_ikqh0v.jpg",
      description:
        "Advanced microneedle technology for dermatological and cosmetic applications. Designed for precise delivery of active ingredients with minimal discomfort.",
    },
    {
      id: 20,
      name: "STAINLESS STEEL BLOOD LANCETS",
      mrp: "₹0.47",
      netContent: "Per piece",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338866/Picsart_25-08-11_16-50-08-016_y5ftjc.jpg",
      description:
        "Sterile, single-use lancets for capillary blood sampling with minimal patient discomfort. Features ultra-sharp stainless steel tips for clean, consistent puncture depth.",
    },
    {
      id: 21,
      name: "GLASS SLIDES",
      mrp: "₹34-45",
      netContent: "50 slides/pack",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338864/Picsart_25-08-11_16-43-17-732_qvffz8.jpg",
      description:
        "Premium microscope slides with ground edges for safe handling and optimal clarity. Standard 75x25mm size with uniform thickness for consistent microscopy results.",
    },
    {
      id: 22,
      name: "HITACHI SAMPLE CUPS",
      mrp: "₹0.60",
      netContent: "Per piece",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338865/Picsart_25-08-16_13-26-46-909_qjmhdh.jpg",
      description:
        "Specialized sample cups designed for compatibility with Hitachi clinical chemistry analyzers. Made from high-quality materials to prevent sample interaction and ensure accurate results.",
    },
    {
      id: 23,
      name: "GLASS MICROSCOPE SLIDES",
      mrp: "₹34-45",
      netContent: "50 slides/pack",
      category: "EQUIPMENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338860/Picsart_25-08-11_16-45-25-384_d2lc56.jpg",
      description:
        "High-quality glass slides with superior optical clarity for microscopic examination. Pre-cleaned and ready to use for various staining and mounting techniques.",
    },
    {
      id: 24,
      name: "RADIOIMMUNOASSAY (RIA) VIAL",
      mrp: "₹0.60",
      netContent: "Per piece",
      category: "STORAGE",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338858/Picsart_25-08-14_14-22-22-313_dk2cb9.jpg",
      description:
        "Specialized vials designed for radioimmunoassay procedures with minimal radiation absorption. Features secure caps to prevent contamination and leakage of radioactive materials.",
    },
    {
      id: 25,
      name: "WBC DILUTING FLUID",
      mrp: "₹150",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339010/Picsart_25-09-03_14-16-01-415_s7s6lu.png",
      description:
        "Premium quality diluting fluid specifically formulated for accurate white blood cell counting. Provides optimal cell preservation and clear visualization under microscopy.",
    },
    {
      id: 26,
      name: "LUGOL IODINE",
      mrp: "₹225",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339006/Picsart_25-09-03_14-10-38-116_ei0gow.png",
      description:
        "Classic iodine-potassium iodide solution used for starch testing and Gram staining procedures. Provides consistent, reliable results in microbiological applications.",
    },
    {
      id: 27,
      name: "DARBKIN'S SOLUTION",
      mrp: "₹165",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339006/Picsart_25-09-03_14-39-51-619_rc57jl.jpg",
      description:
        "Specialized cyanmethemoglobin reagent for accurate hemoglobin estimation in clinical diagnostics. Converts all forms of hemoglobin to stable cyanmethemoglobin for precise measurement.",
    },
    {
      id: 28,
      name: "SODIUM CITRATE(3.8%)",
      mrp: "₹85",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339004/Picsart_25-09-03_14-17-49-679_a1xf6o.png",
      description:
        "Anticoagulant solution specifically formulated for coagulation studies and ESR testing. Prevents blood clotting by binding calcium ions while maintaining cellular integrity.",
    },
    {
      id: 29,
      name: "ACETONE PURE(99%)",
      mrp: "₹125",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339003/Picsart_25-09-03_14-36-22-477_ltgril.jpg",
      description:
        "High-purity solvent ideal for laboratory cleaning, dehydration, and extraction procedures. Excellent for removing residues from glassware without leaving streaks.",
    },
    {
      id: 30,
      name: "CARBOL FUSCHIN DILUENT",
      mrp: "₹110",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339002/Picsart_25-09-03_14-38-15-805_nzbdig.jpg",
      description:
        "Specialized diluting solution for preparing working solutions of carbol fuchsin in staining procedures. Ensures optimal concentration for acid-fast staining techniques.",
    },
    {
      id: 31,
      name: "SEMEN DILUTING FLUID",
      mrp: "₹190",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757339000/Picsart_25-09-03_14-16-50-139_xncecq.png",
      description:
        "Isotonic solution specifically formulated for semen analysis in fertility testing. Preserves sperm motility and morphology while allowing accurate counting.",
    },
    {
      id: 32,
      name: "LIQUID PARAFFIN(LIGHT)",
      mrp: "₹285",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338993/Picsart_25-09-03_14-14-15-550_ojxegr.png",
      description:
        "High-quality mineral oil used as an immersion fluid in microscopy and tissue processing. Provides excellent optical clarity and prevents sample evaporation.",
    },
    {
      id: 33,
      name: "RBC DILUTING FLUID",
      mrp: "₹160",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338992/Picsart_25-09-03_14-15-14-063_rjmn2u.png",
      description:
        "Isotonic solution specifically formulated for accurate red blood cell counting in hematology. Prevents cell cremation and maintains cellular integrity during dilution.",
    },
    {
      id: 34,
      name: "NORMAL SALINE",
      mrp: "₹85",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338992/Picsart_25-09-03_14-12-00-654_veb6jd.png",
      description:
        "Sterile 0.9% sodium chloride solution for medical and laboratory applications. Ideal for wound cleaning, cell washing, and as a diluent for various reagents.",
    },
    {
      id: 35,
      name: "LIQUID PARAAFFIN(HEAVY)",
      mrp: "₹285",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338991/Picsart_25-09-03_14-13-23-798_zhayhe.png",
      description:
        "High-viscosity mineral oil used in microbiology for creating anaerobic conditions in culture media. Also serves as a sealant for preserving specimens and preventing evaporation.",
    },
    {
      id: 36,
      name: "GRAM IODINE SOLUTION",
      mrp: "₹120",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338985/Picsart_25-09-03_13-54-17-563_xmwssn.png",
      description:
        "Essential mordant in Gram staining procedure that forms complexes with crystal violet. Enhances dye retention in Gram-positive bacteria for differential staining.",
    },
    {
      id: 37,
      name: "JSB STAIN B",
      mrp: "₹175",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338983/Picsart_25-09-03_13-59-37-358_huzors.png",
      description:
        "Counterstain component of JSB stain used for malaria parasite detection in blood smears. Provides contrasting coloration to enhance visualization of parasitic forms.",
    },
    {
      id: 38,
      name: "METHANOL 99%",
      mrp: "₹150",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338982/Picsart_25-09-03_14-11-13-622_iwspd7.png",
      description:
        "High-purity solvent used as a fixative in staining procedures and laboratory cleaning. Excellent for blood smear fixation prior to staining and as a solvent for reagents.",
    },
    {
      id: 39,
      name: "LEISHMAN STAIN SOLUTION",
      mrp: "₹165",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338982/Picsart_25-09-03_14-00-26-796_etndtl.png",
      description:
        "Romanowsky-type stain for differential staining of blood cells and malarial parasites. Provides excellent nuclear and cytoplasmic differentiation in hematological preparations.",
    },
    {
      id: 40,
      name: "JSB STAIN A",
      mrp: "₹175",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338980/Picsart_25-09-03_13-59-00-353_eijbjc.png",
      description:
        "Primary stain component of JSB staining method for malaria diagnosis. Specifically designed to enhance contrast between parasitic elements and blood cells.",
    },
    {
      id: 41,
      name: "GIEMSA STAIN SOLUTION",
      mrp: "₹350",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338974/Picsart_25-09-03_13-53-06-696_nqxzai.png",
      description:
        "Gold standard stain for malaria diagnosis and cytogenetic studies. Provides excellent differentiation of nuclear and cytoplasmic details in blood cells.",
    },
    {
      id: 42,
      name: "HYDROCHLORIC ACID HCL N/10",
      mrp: "₹85",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338974/Picsart_25-09-03_13-55-39-581_txfxcu.png",
      description:
        "Standardized acid solution for titration, pH adjustment, and various analytical procedures. Precisely prepared for consistent results in quantitative chemical analysis.",
    },
    {
      id: 43,
      name: "ISOPROPHYL ALCOHAL 99% (EXTRA PURE)",
      mrp: "₹150",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338972/Picsart_25-09-03_13-57-36-103_ebboj2.png",
      description:
        "High-purity disinfectant and solvent with excellent antimicrobial properties. Ideal for surface disinfection, instrument cleaning, and laboratory applications.",
    },
    {
      id: 44,
      name: "FIELD STAIN A",
      mrp: "₹160",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338970/Picsart_25-09-03_13-51-14-385_oqtusx.png",
      description:
        "Rapid staining solution for malaria diagnosis in field conditions and routine laboratories. Part of the Field's staining system that provides quick results with good contrast.",
    },
    {
      id: 45,
      name: "FIELD STAIN B",
      mrp: "₹160",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338966/Picsart_25-09-03_13-51-47-716_mwelxs.png",
      description:
        "Counterstain component of Field's staining method for malaria diagnosis. Completes the staining process by providing contrasting colors to different parasitic stages.",
    },
    {
      id: 46,
      name: "CARBOL FUSCHIN DILUENT",
      mrp: "₹110",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338962/Picsart_25-09-03_13-47-30-193_k3rv1v.png",
      description:
        "Precision diluent for preparing working solutions of carbol fuchsin stain. Ensures optimal concentration for acid-fast staining procedures with consistent results.",
    },
    {
      id: 47,
      name: "DPX MOUNTANT",
      mrp: "₹385",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338962/Picsart_25-09-03_13-49-20-835_rdslcq.png",
      description:
        "Synthetic resin mounting medium for permanent preservation of microscopic preparations. Provides excellent optical clarity and quick drying without shrinkage.",
    },
    {
      id: 48,
      name: "EDTA SOLUTION",
      mrp: "₹120",
      netContent: "500ml",
      category: "LAB REAGENT",
      image:
        "https://res.cloudinary.com/dwnrhnpil/image/upload/v1757338961/Picsart_25-09-03_13-50-12-370_lh7uba.png",
      description:
        "Chelating agent solution used as an anticoagulant in hematology and molecular biology. Effectively binds calcium ions to prevent coagulation while preserving cellular morphology.",
    },
  ];

  // Fetch random products on component mount
  useEffect(() => {
    // Select 3 unique random products
    const getRandomProducts = (products, count) => {
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    };
    
    setPopularProducts(getRandomProducts(products, 3));
  }, []);

  // Manual navigation functions
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevSlide = () => {
    setCurrentSlide(
      (prevSlide) => (prevSlide - 1 + slides.length) % slides.length
    );
  };

  const goToNextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  return (
    <div>
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Mobile image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat lg:hidden"
              style={{ backgroundImage: `url(${slide.mobileImage})` }}
            >
              <div className="absolute inset-0 bg-blue-900 opacity-40"></div>
            </div>

            {/* Desktop image */}
            <div
              className="hidden lg:block absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.desktopImage})` }}
            >
              <div className="absolute inset-0 bg-blue-900 opacity-40"></div>
            </div>

            {/* Slide Content */}
            <div className="relative h-full flex items-center justify-center text-center">
              <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                  <span className="block">{slide.title}</span>
                  <span className="block text-blue-200 mt-2">
                    {slide.subtitle}
                  </span>
                </h1>
                <p className="mt-6 max-w-lg mx-auto text-xl text-blue-100">
                  Trusted by hospitals, clinics, and healthcare providers
                  nationwide for over 15 years.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                  <Link
                    to="/products"
                    className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-900 hover:shadow-lg transition-all duration-300"
                  >
                    Browse Products
                  </Link>
                  <button
                    onClick={handleIndiaMARTClick}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-600 text-white font-medium shadow-md hover:bg-orange-700 hover:shadow-lg transition-all duration-300"
                  >
                    <span>View on IndiaMART</span>
                    <FaExternalLinkAlt className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h1 className="section-title">Popular Products</h1>
          <p className="text-center text-gray-600 mb-10 max-w-5xl text-xs sm:text-sm md:text-lg mx-auto">
            Explore our most sought-after medical supplies and equipment trusted by healthcare professionals nationwide.
          </p>
          
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-900 hover:shadow-lg transition-all duration-300"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title mb-20">Why Choose DELTAGENIX LABWARE?</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="card p-6 bg-blue-50 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-medium text-gray-900">
                Certified Quality
              </h3>
              <p className="mt-2 text-gray-600">
                All our products meet the highest industry standards and
                certifications.
              </p>
            </div>
            <div className="card p-6 bg-blue-50 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-medium text-gray-900">
                Fast Delivery
              </h3>
              <p className="mt-2 text-gray-600">
                We ensure quick and reliable delivery to meet your urgent
                medical needs.
              </p>
            </div>
            <div className="card p-6 bg-blue-50 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600">
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-medium text-gray-900">
                Expert Support
              </h3>
              <p className="mt-2 text-gray-600">
                Our team of medical professionals is ready to assist you with
                any questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Browse our catalog of medical supplies or contact us for
            personalized assistance.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-300"
            >
              View Products
            </Link>
            <button
              onClick={handleIndiaMARTClick}
              className="inline-flex items-center justify-center bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors duration-300"
            >
              <span>Visit IndiaMART</span>
              <FaExternalLinkAlt className="ml-2" />
            </button>
            <Link
              to="/contact"
              className="bg-blue-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;