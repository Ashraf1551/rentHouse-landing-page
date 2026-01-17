import React from "react";
import { Spotlight } from "./ui/Spotlight";
import Navbar from "./Navbar";
import { motion } from "framer-motion";

export function Hero() {
  const images = [
    "/images/house1.png",
    "/images/house2.png",
    "/images/house3.png",
    "/images/house4.png",
  ];

  return (
    <div className="min-h-screen w-full bg-black/[0.96] antialiased relative overflow-hidden flex flex-col">
      <Navbar />
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="flex-1 max-w-7xl mx-auto w-full relative z-10 flex flex-col md:flex-row items-center justify-between px-6 pt-28 md:pt-0 gap-12">
        {/* Left Side: Text */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-20">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50 leading-tight">
            Find Your Dream <br /> Rental Home.
          </h1>
          <p className="mt-6 font-normal text-base md:text-lg text-neutral-300 max-w-lg">
            Discover a wide range of properties that fit your lifestyle. From cozy apartments to spacious villas, your perfect home is just a click away.
          </p>
          <div className="mt-8 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-3 bg-white text-black font-bold rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <div className="relative overflow-hidden h-[1.5em] w-32 text-center">
                  <motion.div
                    animate={{ y: ["0%", "-50%"] }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "reverse",
                      duration: 2,
                      repeatDelay: 3,
                      ease: "easeInOut"
                    }}
                    className="flex flex-col"
                  >
                    <span className="flex items-center justify-center h-[1.5em]">Explore Now</span>
                    <span className="flex items-center justify-center h-[1.5em]">Rent Today</span>
                  </motion.div>
                </div>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-200 to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out" />
            </motion.button>
          </div>
        </div>

        {/* Right Side: Animated Grid */}
        <div className="w-full md:w-1/2 relative z-20">
          <div className="grid grid-cols-2 gap-4">
            {images.map((src, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.15,
                  ease: "easeOut"
                }}
                className={`relative rounded-2xl overflow-hidden aspect-[4/3] group shadow-2xl border border-white/10 ${idx === 1 || idx === 3 ? 'md:mt-8' : ''}`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <img
                  src={src}
                  alt={`Property ${idx + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
