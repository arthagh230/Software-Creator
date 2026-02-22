"use client";

import React from 'react';
import Image from 'next/image';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';

interface GalleryProps {
  gallery: any[] | null;
}

export const Gallery = ({ gallery }: GalleryProps) => {
  // Filter for valid images only to prevent "Invalid URL" errors
  const images = (gallery || []).filter(img => 
    img && 
    typeof img.imageUrl === 'string' && 
    img.imageUrl.startsWith('http')
  );

  return (
    <section id="gallery" className="py-24 px-4 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">My <span className="text-primary text-glow">Gallery</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(0,238,255,0.8)]"></div>
          <p className="mt-6 text-white/40 uppercase tracking-[0.4em] text-[10px]">A glimpse into my creative orbit</p>
        </div>

        {images.length === 0 ? (
          <div className="text-center text-white/20 py-12 uppercase tracking-widest text-xs">The gallery is empty or contains invalid links. Add images from the admin panel.</div>
        ) : (
          <div className="max-w-6xl mx-auto px-12">
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {images.map((img, idx) => (
                  <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3 p-4">
                    <div className="group relative aspect-square rounded-[32px] overflow-hidden bg-white/5 border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl">
                      <Image 
                        src={img.imageUrl} 
                        alt={img.caption || "Gallery image"}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 backdrop-blur-[2px]">
                        <h4 className="text-white font-bold text-lg mb-1">{img.caption}</h4>
                        <p className="text-primary text-[10px] uppercase tracking-widest">View Concept</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 bg-black/50 border-white/10 text-primary hover:bg-primary hover:text-black rounded-2xl" />
              <CarouselNext className="hidden md:flex -right-12 bg-black/50 border-white/10 text-primary hover:bg-primary hover:text-black rounded-2xl" />
            </Carousel>
          </div>
        )}
      </div>
    </section>
  );
};
