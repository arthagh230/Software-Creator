"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/portfolio/Navbar';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

export default function ProjectsPage() {
  const firestore = useFirestore();
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const projectsQuery = useMemoFirebase(() => query(collection(firestore, "projects"), orderBy("displayOrder", "asc")), [firestore]);
  const { data: projects } = useCollection(projectsQuery);

  return (
    <main className="min-h-screen relative bg-[#0b0b0d] overflow-x-hidden selection:bg-primary/30 pt-28">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]"></div>
      </div>

      <Navbar />
      
      <div className="relative z-10 space-y-8 pb-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2 uppercase">MY <span className="text-primary">PROJECTS</span></h1>
          <p className="text-white/30 uppercase tracking-[0.3em] text-[9px] font-bold">A collection of my recent work</p>
        </div>

        <ProjectsSection projects={projects} />
      </div>

      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-[9px] uppercase tracking-[0.4em] text-white/20">
          Arpan Ghosh &copy; {currentYear}
        </p>
      </footer>
    </main>
  );
}