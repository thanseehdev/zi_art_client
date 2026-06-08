import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 md:pb-20 md:pt-12 lg:grid-cols-2 lg:px-10 lg:pb-28 lg:pt-24">
      {/* Content */}
      <div className="min-w-0 text-center lg:text-left">
        <h1 className="mx-auto max-w-xl text-[clamp(2.5rem,10vw,4rem)] font-small leading-[1.04] tracking-[-0.05em] text-[#050617] lg:mx-0">
          Contemporary <br />
          <span className="text-green">Texture Art Studio</span>
        </h1>

        <div className="mt-7 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
          <Link to="/products" className="w-auto rounded-xl bg-green px-5 py-3 text-[12px] font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-soft sm:px-7 sm:py-4 sm:text-[13px]">
            Explore All Products
          </Link>

          <div className="flex items-center justify-center gap-3">
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>

            <span className="text-left text-[12px] leading-4 text-[#686878]">
              Meet Our Artist
            </span>
          </div>
        </div>
      </div>

      {/* Responsive Artwork Section */}
      <div className="relative mx-auto h-[320px] w-full max-w-[500px] sm:h-[400px] lg:h-[500px]">
        {/* Main Card */}
        <div className="absolute left-0 top-0 w-[82%] rotate-[-2deg] rounded-xl bg-white p-3 shadow-soft sm:p-4">
          <div className="mb-4 h-4 w-full rounded bg-[#f4f4f0]" />
          <img
            src="LDRAINE-80_2__45458.png"
            alt=""
            className="h-28 w-full rounded-md object-cover sm:h-40"
          />
        </div>

        {/* Floating Card */}
        <div className="absolute bottom-0 right-0 w-[48%] rotate-[6deg] rounded-xl bg-white p-3 shadow-soft sm:p-4">
          <div className="rounded-lg bg-[#f7f1e7] p-3">
            <img
              src="81x1FD-oW9L._AC_UF894,1000_QL80_.jpg"
              alt=""
              className="h-40 w-full rounded-full object-cover shadow-card sm:h-60"
            />
            <div className="mx-auto mt-4 h-2 w-20 rounded-full bg-[#e6d9c1] sm:mt-5 sm:h-3 sm:w-36" />
          </div>
        </div>
      </div>
    </section>
  );
}
