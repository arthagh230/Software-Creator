"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Github, Facebook, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export const Contact = () => {
  const firestore = useFirestore();
  const profileRef = useMemoFirebase(() => doc(firestore, "userProfile", "arpanGhoshProfile"), [firestore]);
  const { data: profile } = useDoc(profileRef);

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    const whatsappNumber = "8801893398035";
    const text = `Hello Arpan!%0A%0AName: ${name}%0ASubject: ${subject}%0AMessage: ${message}`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 px-6 relative">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 wave-entrance">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-3 uppercase tracking-tighter">Secure <span className="text-primary">Uplink</span></h2>
            <div className="w-16 h-0.5 bg-primary mx-auto rounded-full"></div>
            <p className="mt-4 text-white/30 uppercase tracking-[0.3em] text-[9px] font-bold">Establish a direct link to my orbit</p>
          </div>

          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2 space-y-10 wave-entrance [animation-delay:200ms]">
              <div className="space-y-6">
                <h3 className="font-headline text-lg font-bold text-primary uppercase tracking-widest">Identity</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-white/50 hover:text-primary transition-all group">
                    <div className="p-3 bg-white/5 rounded-2xl border border-white/5 group-hover:border-primary/40 transition-all">
                      <Mail size={18} />
                    </div>
                    <span className="text-xs font-medium tracking-wide">{profile?.contactEmail || "arpanit23@gmail.com"}</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/50 hover:text-primary transition-all group">
                    <div className="p-3 bg-white/5 rounded-2xl border border-white/5 group-hover:border-primary/40 transition-all">
                      <MapPin size={18} />
                    </div>
                    <span className="text-xs font-medium tracking-wide">Chittagong, Bangladesh</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="font-headline text-lg font-bold text-primary uppercase tracking-widest">Social Grid</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, href: profile?.facebookUrl },
                    { icon: Github, href: profile?.githubUrl },
                    { icon: Instagram, href: profile?.instagramUrl },
                  ].map((social, idx) => (
                    <a 
                      key={idx} 
                      href={social.href || "#"} 
                      target="_blank"
                      className="p-4 bg-white/5 rounded-full border border-white/10 hover:border-primary hover:text-primary transition-all hover:-translate-y-1 shadow-md"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <Card className="md:col-span-3 bg-white/[0.01] border-white/5 rounded-[40px] overflow-hidden backdrop-blur-md wave-entrance [animation-delay:400ms]">
              <CardContent className="p-8">
                <form className="space-y-6" onSubmit={handleWhatsAppSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-white/30 ml-1">Name</label>
                      <Input name="name" required placeholder="Full Name" className="bg-white/5 border-white/10 focus:border-primary h-12 rounded-2xl text-xs" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-white/30 ml-1">Email</label>
                      <Input name="email" type="email" required placeholder="Email Address" className="bg-white/5 border-white/10 focus:border-primary h-12 rounded-2xl text-xs" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-white/30 ml-1">Subject</label>
                    <Input name="subject" required placeholder="Message Subject" className="bg-white/5 border-white/10 focus:border-primary h-12 rounded-2xl text-xs" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-white/30 ml-1">Message</label>
                    <Textarea name="message" required placeholder="Type your message here..." className="bg-white/5 border-white/10 focus:border-primary min-h-[120px] rounded-3xl text-xs" />
                  </div>
                  <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/80 text-black font-bold uppercase tracking-[0.2em] rounded-full transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/10 hover:scale-[1.02] active:scale-95 text-xs">
                    <MessageCircle size={18} />
                    Send via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
