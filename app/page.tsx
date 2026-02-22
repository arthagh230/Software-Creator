"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/portfolio/Navbar';
import { Hero } from '@/components/portfolio/Hero';
import { Contact } from '@/components/portfolio/Contact';
import { useDoc, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, limit } from 'firebase/firestore';
import { Sparkles, Zap, Award, Target } from 'lucide-react';

export default function Home() {
  const firestore = useFirestore();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  
  // Fetch Profile
  const profileRef = useMemoFirebase(() => doc(firestore, "userProfile", "arpanGhoshProfile"), [firestore]);
  const { data: profile } = useDoc(profileRef);

  // Fetch Gallery Images for the Side Bubbles (Limit to 3)
  // We use query with limit to ensure we only get what's needed for the Hero
  const galleryQuery = useMemoFirebase(() => query(
    collection(firestore, "galleryImages"), 
    orderBy("displayOrder", "asc"),
    limit(3)
  ), [firestore]);
  const { data: gallery } = useCollection(galleryQuery);

  return (
    <main className="min-h-screen relative bg-[#060608] overflow-x-hidden selection:bg-primary/30 scroll-smooth">
      {/* Immersive Space Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-5%] right-[-5%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[900px] h-[900px] bg-primary/3 rounded-full blur-[180px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-screen pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-[#060608]"></div>
      </div>

      <Navbar />
      
      <div className="relative z-10">
        <Hero profile={profile} gallery={gallery} />
        
        {/* Statistics Section with Smooth Wave Entrance */}
        <section className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              { label: "Experience", value: `${profile?.experienceYears || 2}+ Yrs`, icon: Zap },
              { label: "Projects", value: `${profile?.projectsCount || 15}+`, icon: Target },
              { label: "Reliability", value: "100%", icon: Award },
              { label: "AI Integration", value: "Expert", icon: Sparkles }
            ].map((stat, i) => (
              <div 
                key={i} 
                className="group relative p-6 md:p-8 rounded-[32px] bg-white/[0.02] border border-white/5 text-center hover:border-primary/30 transition-all duration-700 hover:-translate-y-2 backdrop-blur-md overflow-hidden wave-entrance" 
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 border border-primary/20 transition-transform duration-500 shadow-sm">
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1 text-glow">{stat.value}</div>
                  <div className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Contact />
      </div>

      <footer className="py-16 border-t border-white/5 text-center bg-black/20 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-6">
          <div className="mb-8">
             <h2 className="text-xl font-bold tracking-tighter text-white uppercase">Arpan<span className="text-primary">.</span></h2>
             <div className="w-8 h-0.5 bg-primary mx-auto mt-1 rounded-full opacity-50"></div>
          </div>
          <p className="text-[9px] uppercase tracking-[0.4em] text-white/20 leading-loose">
            Engineered with Passion by Arpan Ghosh &copy; {currentYear}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-[9px] uppercase tracking-[0.2em] text-white/10 font-black">
            <span className="hover:text-primary transition-all cursor-pointer">Security Protocol</span>
            <span className="hover:text-primary transition-all cursor-pointer">Quantum UI</span>
            <span className="hover:text-primary transition-all cursor-pointer">Orbit Systems</span>
          </div>
        </div>
      </footer>
    </main>
  );
}