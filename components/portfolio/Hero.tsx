"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Github, Facebook, Instagram, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

interface HeroProps {
  profile: any;
}

export const Hero = ({ profile }: HeroProps) => {
  const mainImageUrl = profile?.heroMainImageUrl || "https://i.postimg.cc/MppPqvmg/IMG-20260206-WA0027.jpg";
  const bubble1Url = profile?.heroBubble1Url || "https://i.postimg.cc/yNWbXkJ8/Whats-App-Image-2026-02-22-at-4-35-51-AM.jpg";
  const bubble2Url = profile?.heroBubble2Url || "https://i.postimg.cc/W1kWYQNS/Whats-App-Image-2026-02-22-at-4-14-41-AM.jpg";

  const name = profile?.name || "Arpan Ghosh";

  return (
    <section className="min-h-[90vh] flex items-center justify-center px-6 lg:px-24 pt-24 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full max-w-7xl mx-auto">
        
        <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-[0.3em] uppercase shadow-lg shadow-primary/5 wave-entrance [animation-delay:200ms]">
              <Star size={10} className="animate-pulse" /> Welcome to my Orbit
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white leading-[1.1] drop-shadow-xl wave-entrance [animation-delay:400ms]">
              {name.split(' ')[0]} <br />
              <span className="text-primary text-glow">{name.split(' ')[1] || ""}</span>
            </h1>
            
            <div className="flex items-center justify-center lg:justify-start gap-4 wave-entrance [animation-delay:600ms]">
               <div className="h-[1px] w-8 bg-gradient-to-r from-primary/50 to-transparent hidden md:block"></div>
               <h2 className="text-base md:text-lg font-bold font-headline tracking-tight text-white/80 uppercase">
                 Software <span className="text-primary">Creator</span>
               </h2>
            </div>
          </div>
          
          <p className="text-white/40 text-xs md:text-sm max-w-lg leading-relaxed font-light tracking-wide backdrop-blur-sm p-5 bg-white/[0.01] border border-white/5 rounded-[32px] mx-auto lg:mx-0 wave-entrance [animation-delay:800ms] animate-float-text">
            {profile?.aboutMe?.substring(0, 160) || "I specialize in building high-performance web applications and specialized POS systems."}...
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 pt-4 items-center wave-entrance [animation-delay:1000ms]">
            <Link href="/projects">
              <Button className="rounded-full px-8 py-5 text-[10px] md:text-xs font-bold bg-primary hover:bg-primary/80 text-black shadow-[0_0_30px_rgba(0,238,255,0.2)] transition-all transform hover:-translate-y-1 group uppercase tracking-widest">
                Explore Work <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, url: profile?.facebookUrl },
                { icon: Github, url: profile?.githubUrl },
                { icon: Instagram, url: profile?.instagramUrl }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.url || "#"} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/30 hover:text-primary hover:border-primary/40 transition-all duration-500"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center order-1 lg:order-2 wave-entrance [animation-delay:500ms]">
          <div className="relative w-80 h-80 md:w-[550px] md:h-[550px] flex items-center justify-center">
            
            {/* Main Hex Portrait */}
            <div className="absolute z-20 group transition-all duration-1000">
              <div className="w-56 h-56 md:w-[320px] md:h-[320px] bg-primary/20 p-1 hexagon-mask cyan-glow animate-float overflow-hidden">
                <div className="w-full h-full bg-[#060608] hexagon-mask flex items-center justify-center overflow-hidden border border-primary/30 relative">
                  <Image 
                    src={mainImageUrl} 
                    alt={name}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                    priority
                    sizes="(max-width: 768px) 240px, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* Orbiting Bubbles - Only 2 as requested */}
            <div className="absolute w-20 h-20 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-primary/30 glass p-1 bubble-glow animate-orbit1 z-30">
                <Image src={bubble1Url} alt="Hero Asset 1" fill className="object-cover rounded-full" sizes="(max-width: 768px) 80px, 128px" />
            </div>

            <div className="absolute w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-primary/30 glass p-1 bubble-glow animate-orbit2 z-30">
                <Image src={bubble2Url} alt="Hero Asset 2" fill className="object-cover rounded-full" sizes="(max-width: 768px) 56px, 80px" />
            </div>

            {/* Background Decorative Rings */}
            <div className="absolute inset-0 border border-primary/10 rounded-full pointer-events-none opacity-40 md:w-[450px] md:h-[450px]"></div>
          </div>
        </div>

      </div>
    </section>
  );
};
