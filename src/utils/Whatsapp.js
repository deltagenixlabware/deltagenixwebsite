// src/utils/whatsapp.js
export const sendWhatsAppEnquiry = (product) => {
  const phoneNumber = "+919999331129"; // 👈 apna number with country code (91 for India)

  const message = `Hi there! 👋

I am interested in the following product:

🧾 *${product.name}*
💰 Price: ${product.price}
📄 Description: ${product.description}
📂 Category: ${product.category}

Features:
${product.features ? product.features.map((f, i) => `- ${f}`).join("\n") : "N/A"}

Please share more details.`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank"); // ✅ Opens in new tab / WhatsApp app
};
