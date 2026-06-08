import React from "react";

export default function Banner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-0 pb-14 sm:px-6 md:pb-20 lg:px-10 lg:pb-24">
      <div className="overflow-hidden rounded-none shadow-soft sm:rounded-2xl">
        <img
          src="/zi_arts_banner2.png"
          alt="ZI Arts Banner"
          className="block h-auto w-full object-cover transition-transform duration-1000 hover:scale-[1.02]"
        />
      </div>
    </section>
  );
}
