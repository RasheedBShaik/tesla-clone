"use client";
import { useState, useRef, TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { MaxContainer } from "./Container";

const images = [
  { title: "Performance", price: "$54,990", url: "https://images.unsplash.com/photo-1566024164372-0281f1133aa6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIzfHxjYXJzfGVufDB8fDB8fHww" },
  { title: "Autopilot", price: "$6,000", url: "https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMxfHxjYXJzfGVufDB8fDB8fHww" },
  { title: "Connectivity", price: "$9.99/mo", url: "https://plus.unsplash.com/premium_photo-1737623479045-a6a27357ffa9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM2fHxjYXJzfGVufDB8fDB8fHwwhttps://plus.unsplash.com/premium_photo-1695281399686-087a07cdc39c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQwfHxjYXJzfGVufDB8fDB8fHww" },
  { title: "Safety", price: "Included", url: "https://images.unsplash.com/photo-1550615162-30dcc978d172?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU0fHxjYXJzfGVufDB8fDB8fHww" },
  { title: "Efficiency", price: "$42,000", url: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTc4fHxjYXJzfGVufDB8fDB8fHww" },
];

export default function PeekCarousel() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  // Math Configuration
  const itemWidth = 93; 
  const gap = 1;        
  const peek = 3;       

  const next = () => { if (index < images.length - 1) setIndex(index + 1); };
  const prev = () => { if (index > 0) setIndex(index - 1); };

  const handleTouchStart = (e: TouchEvent) => { touchStart.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = (e: TouchEvent) => {
    if (!touchStart.current) return;
    const distance = touchStart.current - e.changedTouches[0].clientX;
    if (distance > 50) next();
    if (distance < -50) prev();
    touchStart.current = null;
  };

  const getTransform = () => {
    const moveAmount = itemWidth + gap;
    if (index === 0) return `translateX(0%)`;
    if (index === images.length - 1) {
      return `translateX(calc(-${index * moveAmount}% + ${100 - itemWidth}%))`;
    }
    return `translateX(calc(-${index * moveAmount}% + ${peek + gap}%))`;
  };

  return (
    <section className="relative w-full bg-white overflow-hidden py-12 md:py-20">
      <MaxContainer className="mb-10">
        <div className="flex flex-col items-start">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-gray-900 mb-4">
            Innovation in Motion
          </h2>
          <div className="w-16 h-1 bg-black" />
        </div>
      </MaxContainer>

      {/* Carousel Track */}
      <div className="relative h-[65vh] md:h-[80vh]">
        <div className="px-6 md:px-12 max-w-360 mx-auto h-full overflow-visible">
          <div
            className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.3,1)]"
            style={{ transform: getTransform(), gap: `${gap}%` }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {images.map((item, i) => (
              <div
                key={i}
                // Updated: Click on the item to set it as active
                onClick={() => setIndex(i)}
                className={`h-full shrink-0 transition-all duration-700 cursor-pointer`}
                style={{
                  width: `${itemWidth}%`,
                  opacity: index === i ? 1 : 0.4,
                  transform: `scale(${index === i ? 1 : 0.98})`,
                }}
              >
                <div className="relative w-full h-full overflow-hidden rounded-4xl md:rounded-[3rem] shadow-xl border border-gray-100 group">
                  <Image src={item.url} alt={item.title} fill className="object-cover" unoptimized />
                  
                  {/* Overlay Gradient */}
                  <div className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-700 ${index === i ? "opacity-100" : "opacity-0"}`} />
                  
                  {/* Content Area */}
                  <div className={`absolute bottom-8 left-6 right-6 md:bottom-16 md:left-16 transition-all duration-700 delay-75 ${index === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                    <p className="text-white font-mono font-semibold text-sm md:text-base mb-2 uppercase tracking-widest">{item.price}</p>
                    <h3 className="text-white text-4xl md:text-7xl font-bold tracking-tighter mb-8">{item.title}</h3>
                    
                    {/* Action Buttons - Stop Propagation to prevent the slide click event from firing when clicking buttons */}
                    <div className="flex flex-col sm:flex-row gap-4" onClick={(e) => e.stopPropagation()}>
                      <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors text-sm md:text-base">
                        Order Now
                      </button>
                      <button className="px-8 py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 font-bold rounded-full hover:bg-white/20 transition-colors text-sm md:text-base">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Arrows */}
        <div className="hidden md:flex absolute inset-0 pointer-events-none items-center justify-between px-6 z-20">
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className={`p-4 bg-white/90 backdrop-blur rounded-full shadow-lg pointer-events-auto transition-all ${index === 0 ? "opacity-0 invisible" : "opacity-100 hover:bg-black hover:text-white"}`}>
            <ChevronLeft size={24} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className={`p-4 bg-white/90 backdrop-blur rounded-full shadow-lg pointer-events-auto transition-all ${index === images.length - 1 ? "opacity-0 invisible" : "opacity-100 hover:bg-black hover:text-white"}`}>
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Pagination Footer */}
      <MaxContainer>
        <div className="flex justify-center items-center mt-12 gap-3">
          {images.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} className="group py-2 focus:outline-none w-3">
              <div className={`rounded-full transition-all duration-500 h-2.5 ${index === i ? "bg-gray-800" : "bg-gray-300 group-hover:bg-gray-400 hover:cursor-pointer"}`} />
            </button>
          ))}
        </div>
      </MaxContainer>
    </section>
  );
}