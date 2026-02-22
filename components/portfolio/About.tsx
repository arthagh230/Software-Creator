"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { History, Briefcase, GraduationCap, Zap, Target, Award } from 'lucide-react';

interface AboutProps {
  profile: any;
}

export const About = ({ profile }: AboutProps) => {
  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Bio Section with Floating Text */}
            <div className="space-y-8 wave-entrance">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-[9px] font-bold uppercase tracking-[0.3em]">
                <Zap size={10} /> The Mission
              </div>
              
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-white uppercase tracking-tight leading-none">
                Decoding My <span className="text-primary text-glow">Identity</span>
              </h3>
              
              <div className="relative p-6 md:p-8 rounded-[32px] bg-white/[0.02] border border-white/5 backdrop-blur-md animate-float-text">
                <p className="text-sm md:text-base text-white/80 leading-relaxed font-medium bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">
                  {profile?.aboutMe || "I'm Arpan Ghosh, a dedicated Software Creator. I thrive at the intersection of complex code and artistic design, building digital experiences that resonate."}
                </p>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-6 rounded-[28px] border border-white/5 hover:border-primary/20 transition-all group">
                  <div className="text-primary text-2xl font-bold mb-1 group-hover:scale-110 transition-transform">{profile?.experienceYears || "2"}+</div>
                  <div className="text-[9px] text-white/30 uppercase tracking-widest font-black">Experience Orbit</div>
                </div>
                <div className="bg-white/5 p-6 rounded-[28px] border border-white/5 hover:border-primary/20 transition-all group">
                  <div className="text-primary text-2xl font-bold mb-1 group-hover:scale-110 transition-transform">{profile?.projectsCount || "15"}+</div>
                  <div className="text-[9px] text-white/30 uppercase tracking-widest font-black">Successful Launches</div>
                </div>
              </div>
            </div>

            {/* Strategic Operations Cards */}
            <div className="space-y-4 wave-entrance [animation-delay:300ms]">
              <h3 className="font-headline text-lg font-bold text-white/40 uppercase tracking-[0.4em] mb-6 px-1">Strategic Operations</h3>
              <div className="grid gap-4">
                {[
                  { icon: Target, title: "Modern Web Apps", desc: "Crafting fast, responsive interfaces using Next.js 15." },
                  { icon: Briefcase, title: "Specialized Systems", desc: "Expertise in building high-performance POS solutions." },
                  { icon: Award, title: "Visual Precision", desc: "Focusing on pixel-perfect UI and smooth user journeys." }
                ].map((item, idx) => (
                  <Card key={idx} className="bg-white/[0.01] border-white/5 hover:border-primary/30 hover:bg-white/[0.03] transition-all duration-500 rounded-[28px] overflow-hidden backdrop-blur-md group cursor-default">
                    <CardContent className="p-5 flex gap-5 items-center">
                      <div className="p-3.5 bg-primary/10 rounded-2xl text-primary border border-primary/20 group-hover:bg-primary group-hover:text-black transition-all duration-500 shadow-lg shadow-primary/5">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white uppercase tracking-wider mb-1">{item.title}</h4>
                        <p className="text-[11px] text-white/30 leading-snug font-light">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
