import React from "react";

export default function Owner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-0 pb-20 sm:px-6 md:pb-24 lg:px-10 lg:pb-32">
      <div className="group relative overflow-hidden rounded-none shadow-soft sm:rounded-3xl">
        <img
          src="/zi_arts_owner.png"
          alt="ZI Arts Owner"
          className="h-[320px] w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105 sm:h-[500px] lg:h-[550px]"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-navy/90 via-navy/45 to-transparent px-5 py-8 text-center text-white sm:p-10 lg:p-12">
          <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
            Meet the Owner
          </h2>

          <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm md:text-[15px]">
            Discover a collection of carefully selected artworks that bring beauty,
            creativity, and character to every space. Whether for your home, office, or
            a special project, our pieces are designed to inspire, create lasting
            impressions, and add a unique artistic touch to your surroundings.
          </p>
        </div>
      </div>
    </section>
  );
}
