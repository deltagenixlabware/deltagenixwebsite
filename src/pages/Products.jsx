import React, { useState, useEffect } from "react";
import { FaSearch, FaFilter } from "react-icons/fa";

// Image Modal Component (unchanged)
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

// Updated Product Card with improved responsiveness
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
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.864 3.488" />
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

// Updated Products component with search and filter functionality
const Products = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const productsPerPage = { mobile: 4, tablet: 9, desktop: 12 };

  // Your products array remains the same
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

  // Now the original IDs 1-24 products come after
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


  // Get unique categories from products
  const categories = [
    "ALL",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter products based on search term and selected category
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "ALL" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getProductsPerPage = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return productsPerPage.mobile;
      if (window.innerWidth < 1024) return productsPerPage.tablet;
      return productsPerPage.desktop;
    }
    return productsPerPage.desktop;
  };

  const [itemsPerPage, setItemsPerPage] = useState(getProductsPerPage());

  useEffect(() => {
    const handleResize = () => setItemsPerPage(getProductsPerPage());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when search changes
  };

  // Handle category filter change
  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Generate pagination buttons with limits for mobile
  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisibleButtons = window.innerWidth < 640 ? 5 : 10;

    let startPage = Math.max(
      1,
      currentPage - Math.floor(maxVisibleButtons / 2)
    );
    let endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1);

    if (endPage - startPage + 1 < maxVisibleButtons) {
      startPage = Math.max(1, endPage - maxVisibleButtons + 1);
    }

    // Previous button
    buttons.push(
      <button
        key="prev"
        onClick={() => paginate(currentPage > 1 ? currentPage - 1 : 1)}
        disabled={currentPage === 1}
        className="px-2 sm:px-3 py-1 sm:py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center text-xs sm:text-sm"
      >
        Prev
      </button>
    );

    // First page and ellipsis if needed
    if (startPage > 1) {
      buttons.push(
        <button
          key={1}
          onClick={() => paginate(1)}
          className="px-2 sm:px-3 py-1 sm:py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors text-xs sm:text-sm"
        >
          1
        </button>
      );

      if (startPage > 2) {
        buttons.push(
          <span key="ellipsis-start" className="px-1 sm:px-2 py-1 sm:py-2">
            ...
          </span>
        );
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => paginate(i)}
          className={`px-2 sm:px-3 py-1 sm:py-2 rounded-md ${
            currentPage === i
              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
              : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
          } transition-colors text-xs sm:text-sm`}
        >
          {i}
        </button>
      );
    }

    // Last page and ellipsis if needed
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(
          <span key="ellipsis-end" className="px-1 sm:px-2 py-1 sm:py-2">
            ...
          </span>
        );
      }

      buttons.push(
        <button
          key={totalPages}
          onClick={() => paginate(totalPages)}
          className="px-2 sm:px-3 py-1 sm:py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors text-xs sm:text-sm"
        >
          {totalPages}
        </button>
      );
    }

    // Next button
    buttons.push(
      <button
        key="next"
        onClick={() =>
          paginate(currentPage < totalPages ? currentPage + 1 : totalPages)
        }
        disabled={currentPage === totalPages}
        className="px-2 sm:px-3 py-1 sm:py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center text-xs sm:text-sm"
      >
        Next
      </button>
    );

    return buttons;
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto py-10 sm:py-12 md:py-16">
        <div className="text-center bg-blue-50 mb-8 sm:mb-12 md:mb-16 py-10 sm:py-12 md:py-16 px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our Products
          </h1>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Discover our range of high-quality medical products and healthcare
            solutions
          </p>
        </div>

        {/* Search and Filter Row */}
        <div className="px-4 sm:px-6 md:px-8 lg:px-10 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full sm:w-2/3 md:w-1/2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search products by name or description..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="relative w-full sm:w-1/3 md:w-1/4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaFilter className="h-5 w-5 text-gray-400" />
              </div>
              <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="px-4 sm:px-6 md:px-8 lg:px-10 mb-6">
          <p className="text-sm text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory !== "ALL" && ` in category "${selectedCategory}"`}
          </p>
        </div>

        {/* Products Grid */}
        {currentProducts.length > 0 ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-6 md:px-8 lg:px-10">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="px-4 sm:px-6 md:px-8 lg:px-10 py-12 text-center">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No products found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search terms or filter criteria.
              </p>
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 sm:mt-10 px-4">
            <nav className="flex flex-wrap justify-center gap-1 sm:gap-2">
              {renderPaginationButtons()}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
