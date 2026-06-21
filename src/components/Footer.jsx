import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t border-[#e5e5ec] bg-white"
      style={{
        backgroundImage: "url('/paint.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/90"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        
        {/* GRID LAYOUT */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* 1. Logo + About */}
         <div className="flex flex-col items-start">
  <img
    src="/zi_arts_logo.jpg"
    alt="ZI Arts Logo"
    className="h-14 w-auto rounded-sm"
  />

  {/* Brand Name */}
  <p className="mt-3 text-[15px] font-semibold text-black">
    Zi Art
  </p>

  {/* Tagline */}
  <p className="text-[12px] text-[#6f6f7b]">
    Contemporary Texture Art Studio
  </p>
</div>

          {/* 2. Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-black mb-3">
              Contact
            </h4>

            <div className="flex flex-col gap-2 text-[13px] text-[#6f6f7b]">
              <a
                href="mailto:ziartsartgallery@gmail.com"
                className="flex items-center gap-2 hover:text-black transition"
              >
                <Mail size={14} />
                ziartsartgallery@gmail.com
              </a>

              <a
                href="tel:+918943169933"
                className="flex items-center gap-2 hover:text-black transition"
              >
                <Phone size={14} />
                +91 89431 69933
              </a>
            </div>
          </div>

          {/* 3. Links */}
          <div>
            <h4 className="text-sm font-semibold text-black mb-3">
              Quick Links
            </h4>

            <div className="flex flex-col gap-2 text-[13px] text-[#6f6f7b]">
              <a href="#" className="hover:text-black transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-black transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-black transition">
                Shipping & Returns
              </a>
              <a href="#" className="hover:text-black transition">
                Contact Us
              </a>
            </div>
          </div>

          {/* 4. Social */}
          <div>
            <h4 className="text-sm font-semibold text-black mb-3">
              Follow Us
            </h4>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/ziartzs?igsh=M3BvZmgxb2hicHJj"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#d7d7df] bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:text-black"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://wa.me/918943169933"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#d7d7df] bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:text-black"
              >
                <FaWhatsapp size={18} />
              </a>

              <a
                href="tel:+918943169933"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#d7d7df] bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:text-black"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-[#e5e5ec] pt-6 text-center text-[12px] text-[#7a7a88]">
          © 2026 Zi Art. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
