import React from "react";

const approaches = [
  {
    icon: "/customsize.png",
    title: "CUSTOM SIZE",
    desc: "We make custom sizes based on your needs, so your artwork fits perfectly in your space.",
    bg: "bg-[#dbeafe]",
  },
  {
    icon: "/Fast.png",
    title: "FAST SHIPPING",
    desc: "We deliver your orders quickly and handle every item with care to ensure it reaches you on time.",
    bg: "bg-[#f8d5ee]",
  },
  {
    icon: "/safe.png",
    title: "SAFE DELIVERY",
    desc: "Your artwork is packed securely with proper protection so it arrives safely without any damage.",
    bg: "bg-[#8df2bd]",
  },
  {
    icon: "/support.png",
    title: "SUPPORT 24/7",
    desc: "Our team is always available to help you anytime with your questions or support needs.",
    bg: "bg-[#d9d2ff]",
  },
];

export default function Approach() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      
      {/* Heading */}
      <div className="mb-10 flex justify-center">
        <div className="relative">
          <div
            className="h-[60px] w-[min(90vw,320px)] rounded-full bg-[#433865] sm:h-[75px] sm:w-[500px] lg:h-[85px] lg:w-[700px]"
            style={{
              clipPath:
                "polygon(2% 35%, 6% 20%, 30% 18%, 65% 20%, 90% 18%, 98% 30%, 96% 42%, 100% 60%, 96% 82%, 8% 78%, 0% 60%, 4% 45%)",
            }}
          />
          <h2 className="absolute inset-0 flex items-center justify-center text-lg font-medium uppercase tracking-[0.08em] text-white sm:text-3xl lg:text-[44px]">
            OUR APPROACH
          </h2>
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {approaches.map((item, index) => (
          <div
            key={index}
            className="group rounded-xl border border-[#dedee6] bg-white/55 p-6 backdrop-blur-sm
            transition-transform duration-200 ease-out
            hover:-translate-y-1 hover:shadow-md
            sm:p-7 lg:p-9"
          >
            {/* Icon */}
            <div
              className={`mb-6 flex h-10 w-10 items-center justify-center rounded-lg 
              transition-transform duration-200 group-hover:scale-110
              sm:mb-8 lg:mb-10 ${item.bg}`}
            >
              <img
                src={item.icon}
                alt={item.title}
                className="h-6 w-6 object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="text-lg font-medium text-[#111225] sm:text-[20px]">
              {item.title}
            </h3>

            {/* Description */}
            <p className="mt-4 text-[13px] leading-6 text-[#6f6f7f] lg:max-w-xs">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}
