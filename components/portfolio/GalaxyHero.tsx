"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const GalaxyHero = () => {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-main')?.imageUrl || "";
  const rotatingImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <section className="container mx-auto px-6 flex items-center justify-center">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
        <div className="text-center lg:text-left space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full glass border-accent/20 text-accent text-xs font-bold tracking-[0.3em] uppercase">
            Digital Creator
          </div>
          <h1 className="font-headline text-6xl md:text-8xl font-bold leading-[1.1] tracking-tighter">
            ARPAN <br />
            <span className="text-accent">GHOSH</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-lg leading-relaxed">
            Crafting the future of the web with 3D interfaces and seamless user experiences.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
            <button className="px-10 py-4 bg-accent text-accent-foreground font-bold rounded-2xl hover:translate-y-[-4px] transition-all shadow-xl shadow-accent/30 active:scale-95">
              EXPLORE WORK
            </button>
            <button className="px-10 py-4 glass rounded-2xl font-bold hover:bg-white/10 transition-all border-white/5">
              GET IN TOUCH
            </button>
          </div>
        </div>

        <div className="flex justify-center items-center galaxy-container-3d">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] flex items-center justify-center">
            
            {/* Center Portrait with Depth */}
            <div className="absolute z-20 group">
              <div className="w-56 h-56 md:w-80 md:h-80 rounded-[40px] border-[6px] border-accent/20 p-2 glass shadow-[0_0_80px_rgba(100,149,237,0.3)] animate-float overflow-hidden group-hover:border-accent/50 transition-colors">
                <Image 
                  src={profileImage} 
                  alt="Arpan Ghosh"
                  width={320}
                  height={320}
                  className="rounded-[32px] object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
                  data-ai-hint="professional man portrait"
                />
              </div>
            </div>

            {/* 3D Rotating Orbit System */}
            <div className="absolute inset-0 flex items-center justify-center galaxy-spin-3d">
              {rotatingImages.map((img, idx) => {
                const angle = (idx / rotatingImages.length) * 360;
                const radius = 240; // Desktop radius
                return (
                  <div 
                    key={img.id}
                    className="absolute w-16 h-16 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-white/10 shadow-2xl galaxy-item-3d glass p-1"
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(${radius}px)`
                    }}
                  >
                    <div className="w-full h-full relative rounded-xl overflow-hidden">
                      <Image 
                        src={img.imageUrl} 
                        alt={img.description}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Orbital Rings */}
            <div className="absolute inset-[-60px] border border-white/5 rounded-full rotate-45 pointer-events-none"></div>
            <div className="absolute inset-[-120px] border border-white/5 rounded-full -rotate-12 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};