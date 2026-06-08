import React from "react";
import { Link } from "react-router-dom";

export default function Header() {


  return (
    <header className="flex flex-col items-center px-4 py-6 border-b border-[#e5e5eb] bg-white/60 backdrop-blur-md sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-6">
        <img
          src="/zi_arts_logo.jpg"
          alt="ZI Arts Logo"
          className="h-12 sm:h-14 w-auto rounded-sm"
        />

        <div className="h-10 w-px bg-black/20"></div>

        <div>
          <h1
            className="text-3xl sm:text-4xl leading-none"
            style={{
              fontFamily: "Cinzel, serif",
              letterSpacing: "0.08em",
              fontWeight: 500,
            }}
          >
            ZI ART
          </h1>

          <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-gray-500">
            Textured Art Studio
          </p>
        </div>
      </Link>

 
    </header>
  );
}
