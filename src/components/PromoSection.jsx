import React from "react";

export default function PromoSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-0 pb-20 sm:px-6 md:pb-24 lg:px-10 lg:pb-32">
      <div className="grid overflow-hidden rounded-none bg-[#433865] sm:rounded-2xl lg:grid-cols-2">
        {/* Text Section */}
        <div className="bg-navy px-6 py-12 text-center text-white sm:px-10 sm:py-16 md:px-16 lg:py-20 lg:text-left">
          <h2 className="mx-auto max-w-md text-[clamp(2rem,7vw,2.625rem)] font-medium leading-[1.08] tracking-[-0.05em] lg:mx-0">
            Our Passion is Your Inspiration
          </h2>

          <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/70 lg:mx-0 lg:mt-8">
            With each Livary Wall we send you our passion for beautiful things
            for your home. The content of each wall is agreed with the Creators.
          </p>
        </div>

        {/* Image Section */}
        <div className="h-full min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
