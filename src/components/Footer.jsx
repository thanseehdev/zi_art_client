import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t border-[#d9d9df] bg-white"
      style={{
        backgroundImage: "url('/paint.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/85"></div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 text-center sm:px-6 md:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-20 lg:text-left">
        {/* Logo Section */}
        <div className="flex flex-col items-center lg:items-start">
          <img
            src="/zi_arts_logo.jpg"
            alt="ZI Arts Logo"
            className="h-12 w-auto sm:h-16 lg:h-20 rounded-sm"
          />
          <p className="mt-4 max-w-xs text-[12px] leading-5 text-[#777785]">
            © 2026 Zi Art | Contemporary Texture Art Studio.
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[12px] text-[#696978] lg:gap-8">
          <a href="#" className="transition hover:text-black">
            Privacy Policy
          </a>
          <a href="#" className="transition hover:text-black">
            Terms of Service
          </a>
          <a href="#" className="transition hover:text-black">
            Shipping & Returns
          </a>
          <a href="#" className="transition hover:text-black">
            Contact Us
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/ziartzs?igsh=M3BvZmgxb2hicHJj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d7d7df] bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:text-black"
          >
            <FaInstagram size={18} />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/918943169933"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d7d7df] bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:text-black"
          >
            <FaWhatsapp size={18} />
          </a>

          {/* Call */}
          <a
            href="tel:+918943169933"
            aria-label="Call"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d7d7df] bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:text-black"
          >
            <Phone size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
