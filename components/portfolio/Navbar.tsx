"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Home, User, Briefcase } from 'lucide-react';

export const Navbar = () => {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/about', label: 'About', icon: User },
    { href: '/projects', label: 'Projects', icon: Briefcase },
  ];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[90%] md:w-auto px-6 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl flex items-center justify-between gap-8 animate-in fade-in slide-in-from-top-10 duration-1000">
      <Link href="/" className="group flex items-center gap-2">
        <div className="w-7 h-7 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-all">
          <span className="text-primary font-bold text-xs">A</span>
        </div>
        <div className="hidden sm:flex flex-col">
          <h1 className="text-xs font-bold tracking-tighter text-white leading-none">
            Arpan<span className="text-primary">.</span>
          </h1>
        </div>
      </Link>

      <nav className="flex items-center gap-4 md:gap-8">
        <ul className="flex items-center gap-4 md:gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 relative py-2 flex items-center gap-1.5",
                  pathname === item.href 
                    ? "text-primary" 
                    : "text-white/40 hover:text-primary"
                )}
              >
                <item.icon size={13} className={pathname === item.href ? "text-primary" : ""} />
                <span className="hidden sm:inline">{item.label}</span>
                {pathname === item.href && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-primary shadow-lg rounded-full"></span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="h-4 w-px bg-white/10 mx-1"></div>

        <Link
          href="/admin/login"
          className="group p-2 bg-white/5 border border-white/10 rounded-full text-white/30 hover:text-primary hover:border-primary/40 transition-all"
          title="Admin"
        >
          <ShieldCheck size={14} />
        </Link>
      </nav>
    </header>
  );
};