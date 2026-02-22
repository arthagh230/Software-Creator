"use client";

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

interface ProjectProps {
  projects: any[] | null;
}

export const ProjectsSection = ({ projects }: ProjectProps) => {
  // Filter for valid images only to prevent "Invalid URL" errors
  const displayProjects = (projects || []).filter(project => 
    project && 
    typeof project.imageUrl === 'string' && 
    project.imageUrl.startsWith('http')
  );

  return (
    <section id="projects" className="container mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 uppercase tracking-tighter">Mission <span className="text-primary">Archive</span></h2>
        <div className="w-16 h-0.5 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayProjects.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white/[0.02] rounded-[32px] border border-dashed border-white/10">
            <p className="text-white/30 italic text-sm">Awaiting new mission logs or checking for valid image links...</p>
          </div>
        ) : (
          displayProjects.map((project) => (
            <Card key={project.id} className="bg-white/[0.02] border-white/5 overflow-hidden group hover:border-primary/30 transition-all duration-500 rounded-[32px] backdrop-blur-sm">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image 
                  src={project.imageUrl} 
                  alt={project.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a href={project.demoLink} target="_blank" className="p-3 bg-primary text-black rounded-full hover:scale-110 transition-transform shadow-lg">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              <CardContent className="p-6 space-y-3">
                <h3 className="text-lg font-bold tracking-tight text-white/90 uppercase">{project.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed line-clamp-2 font-light">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies?.map((tech: string, i: number) => (
                    <span key={i} className="text-[8px] uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/5 rounded-full text-white/30 font-bold">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </section>
  );
};
