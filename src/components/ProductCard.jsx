import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaEye } from "react-icons/fa";
import { Trash2 } from "lucide-react";

export default function ProductCard({ product, isAdmin = false, onDelete }) {
  const [showImage, setShowImage] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size properly
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768); // Tailwind md breakpoint
    };

    checkScreen(); // initial
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Format price as currency (INR)
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(product.price);

  // WhatsApp message
  const messageText = `Hello 👋

I am interested in:
🖼️ ${product.title}
💰 Price: ₹${product.price}

Here is the product image:
${product.image || "Image not available"}`;

  const encodedMessage = encodeURIComponent(messageText);
  const whatsappUrl = `https://wa.me/918943169933?text=${encodedMessage}`;

  return (
    <>
      {/* CARD */}
      <div className="flex flex-col h-full text-center bg-white/40 backdrop-blur-sm rounded-2xl border border-[#e2e2eb] p-3 sm:p-4 transition-all duration-300 hover:shadow-card hover:-translate-y-1">

        {/* Product Image */}
        <div className="relative rounded-xl overflow-hidden border border-[#d6d6df] bg-[#f4f4f2] flex-grow flex items-center justify-center group">

          {/* New Badge */}
          <span className="absolute left-3 top-3 z-10 bg-green px-2 py-1 text-[9px] font-semibold uppercase text-white rounded-sm">
            New
          </span>

          {/* View Button (Desktop Only) */}
          <button
            onClick={() => setShowImage(true)}
            className="hidden md:flex absolute top-3 right-3 z-10 items-center gap-1 bg-black/30 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-black/60 transition-all duration-300"
          >
            <FaEye size={10} />
            View
          </button>

          {/* Image */}
          <div className="grid aspect-[4/5] w-full place-items-center p-2">
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              onClick={() => {
                if (isMobile) setShowImage(true);
              }}
              className="h-[92%] w-[84%] object-cover shadow-card sm:w-[82%] rounded-sm cursor-zoom-in"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="mt-4 flex flex-col justify-between flex-shrink-0">
          <h3 className="text-sm font-medium text-[#202033] line-clamp-1">
            {product.title}
          </h3>

          {product.price && product.price >= 1 && (
            <div className="mt-1.5 flex justify-center items-center gap-2 text-sm">
              <span className="font-semibold text-green">{formattedPrice}</span>
            </div>
          )}

          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-white py-2.5 px-4 text-[11px] font-bold shadow-sm transition-all duration-300 hover:bg-[#20ba56] hover:shadow-md active:scale-95"
          >
            <FaWhatsapp size={15} />
            <span>Enquire on WhatsApp</span>
          </a>

          {/* Admin Delete */}
          {isAdmin && onDelete && (
            <button
              onClick={() => onDelete(product._id)}
              className="mt-2 flex items-center justify-center gap-1.5 w-full py-2 px-4 rounded-xl border border-red-200 text-red-500 text-[11px] font-semibold hover:bg-red-50 active:bg-red-100 transition-colors duration-200"
            >
              <Trash2 size={13} />
              <span>Delete Artwork</span>
            </button>
          )}
        </div>
      </div>

      {/* IMAGE MODAL */}
      {showImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowImage(false)}
        >
          {/* Close Button */}
          <button
            onClick={() => setShowImage(false)}
            className="absolute top-5 right-5 text-white text-xl bg-black/50 px-3 py-1 rounded-full hover:bg-black"
          >
            ✕
          </button>

          {/* Image */}
          <img
            src={product.image}
            alt={product.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </>
  );
}
