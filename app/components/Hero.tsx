// have some extra content in this component here

"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    title: "Model 1",
    subtitle: "Starting at $42,990", // Individual content
    video: "/car1.mp4",
    desktopImg:
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=2070",
    mobileImg:
      "https://images.unsplash.com/photo-1561580119-6462845b21a3?q=80&w=1000",
    btn1: "Order Now",
    btn2: "Demo Drive",
  },
  {
    title: "Model 2",
    subtitle: "Available for Immediate Delivery", // Individual content
    desktopImg: "/image1.jpg",
    mobileImg:
      "https://images.unsplash.com/photo-1541348263662-e068662d82af?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGNhcnN8ZW58MHx8MHx8fDA%3D",
    btn1: "Order Now",
    btn2: "Learn More",
  },
  {
    title: "Model 3",
    subtitle: "From $38,430 after Federal Tax Credit", // Individual content
    desktopImg:
      "https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?q=80&w=2070",
    mobileImg:
      "https://images.unsplash.com/photo-1516298252535-cf2ac5147f9b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE5fHxjYXJzfGVufDB8fDB8fHww",
    btn1: "Order Now",
    btn2: "Learn More",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const current = slides[index];
  const isVideo = !!current.video;

  const next = useCallback(() => {
    setIndex((p) => (p + 1) % slides.length);
    setIsPlaying(true);
  }, []);

  const prev = () => {
    setIndex((p) => (p - 1 + slides.length) % slides.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (!isVideo) {
      const timer = setTimeout(next, 5000);
      return () => clearTimeout(timer);
    }
  }, [index, isVideo, next]);

  return (
    <section className="relative h-[75vh] w-full bg-black text-white overflow-hidden">
      {/* 1. Background Media */}
      <div className="absolute inset-0 h-full w-full">
        {isVideo ? (
          <video
            ref={videoRef}
            key={current.video}
            autoPlay
            muted
            playsInline
            onEnded={next}
            className="h-full w-full object-cover object-center opacity-85 transition-opacity duration-1000"
          >
            <source src={current.video} type="video/mp4" />
          </video>
        ) : (
          <picture className="h-full w-full">
            <source media="(max-width: 767px)" srcSet={current.mobileImg} />
            <Image
              src={current.desktopImg}
              alt={current.title}
              fill
              priority
              unoptimized
              className="object-cover object-center opacity-80 transition-opacity duration-1000"
            />
          </picture>
        )}
      </div>

      {/* 2. Content Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-start py-12 px-10 pointer-events-none">
        <div
          key={current.title}
          className="text-center w-full animate-in fade-in slide-in-from-top-4 duration-1000 mt-10 md:mt-0"
        >
          <h1 className="text-4xl md:text-[56px] font-semibold tracking-widest uppercase mb-1 drop-shadow-md">
            {current.title}
          </h1>

          <div className="animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-300">
            <p className="text-[12px] md:text-sm font-medium tracking-[0.15em] opacity-90 uppercase pointer-events-auto cursor-pointer hover:opacity-100 transition-opacity inline-block border-b border-white/40 pb-0.5">
              {current.subtitle}
            </p>
          </div>
        </div>

        {/* mt-auto pushes the buttons and dots to the bottom of the flex container */}
        <div className="w-full mt-auto flex flex-col items-center gap-10 ">
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-135">
            <button className="w-full sm:flex-1 bg-white/95 text-[#171a20] py-3 rounded font-medium text-[12px] tracking-widest uppercase active:scale-[0.97] transition-all">
              {current.btn1}
            </button>
            <button className="w-full sm:flex-1 bg-[#171a20]/75 text-white py-3 rounded font-medium backdrop-blur-md text-[12px] tracking-widest uppercase border border-white/10 active:scale-[0.97] transition-all">
              {current.btn2}
            </button>
          </div>

          {/* Dots at the very bottom */}
          <div className="flex gap-4 items-center mb-2 pointer-events-auto">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`transition-all duration-500 rounded-full border border-white/40 ${
                  index === i
                    ? "w-3 h-3 bg-white scale-125 shadow-[0_0_10px_white]"
                    : "w-2.5 h-2.5 bg-transparent hover:cursor-pointer"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* 3. Controls */}
      {isVideo && (
        <div className="absolute bottom-10 left-6 md:left-10 z-50">
          <button
            onClick={togglePlay}
            className="p-3 bg-black/20 backdrop-blur-sm rounded-full border border-white/10 hover:bg-white/10 transition-all active:scale-90"
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-0.5" />
            )}
          </button>
        </div>
      )}

      <button
        onClick={prev}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-40 p-2 bg-black/10 md:bg-transparent rounded-full hover:bg-white/10 transition-all pointer-events-auto"
      >
        <ChevronLeft size={36} strokeWidth={1.5} className="hidden md:block md:w-12 md:h-12" />
      </button>

      <button
        onClick={next}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-40 p-2 bg-black/10 md:bg-transparent rounded-full hover:bg-white/10 transition-all pointer-events-auto"
      >
        <ChevronRight size={36} strokeWidth={1.5} className="hidden md:block md:w-12 md:h-12" />
      </button>
    </section>
  );
}
