"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface SkillsProps {
  skills: any[] | null;
}

export const Skills = ({ skills }: SkillsProps) => {
  const displaySkills = skills || [
    { name: 'HTML / CSS', proficiencyLevel: 'Expert', level: 95 },
    { name: 'JavaScript', proficiencyLevel: 'Expert', level: 90 },
    { name: 'React / Next.js', proficiencyLevel: 'Advanced', level: 85 },
    { name: 'Firebase', proficiencyLevel: 'Advanced', level: 80 },
  ];

  return (
    <section id="skills" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-3 uppercase tracking-tighter">Technical <span className="text-primary">Assets</span></h2>
            <div className="w-16 h-0.5 bg-primary mx-auto rounded-full shadow-lg"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {displaySkills.map((skill, idx) => {
              const levelMap: any = { 'Expert': 95, 'Advanced': 85, 'Intermediate': 70, 'Beginner': 50 };
              const levelValue = skill.level || levelMap[skill.proficiencyLevel] || 75;
              
              return (
                <Card key={idx} className="bg-white/[0.02] border-white/5 overflow-hidden group hover:border-primary/20 transition-all rounded-3xl">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(0,238,255,0.8)]"></div>
                        <span className="font-headline font-bold text-sm text-white/90 uppercase tracking-wide">{skill.name}</span>
                      </div>
                      <span className="text-primary font-mono text-[10px] font-bold">{levelValue}%</span>
                    </div>
                    <Progress value={levelValue} className="h-1 bg-white/5" />
                    <div className="mt-2 text-[9px] text-white/20 uppercase tracking-[0.2em] font-bold">{skill.proficiencyLevel}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  );
};