
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Lock, Mail, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/admin/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Access Granted",
        description: "Welcome back, Arpan. Establishing secure uplink.",
      });
      router.push('/admin/dashboard');
    } catch (error: any) {
      console.error("Login Error:", error);
      let message = "Authorization sequence failed.";
      
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = "Invalid email or credentials.";
      } else if (error.code === 'auth/too-many-requests') {
        message = "Too many attempts. Systems locked momentarily.";
      }

      toast({
        variant: "destructive",
        title: "Login Failure",
        description: message,
      });
    } finally {
      setLoading(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0b0d]">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0b0b0d] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[100px]"></div>

      <div className="absolute top-8 left-8 z-10">
        <Link href="/" className="flex items-center gap-2 text-white/40 hover:text-primary transition-colors uppercase tracking-[0.4em] text-[10px] font-black">
          <ArrowLeft className="w-4 h-4" />
          Back to Orbit
        </Link>
      </div>

      <Card className="w-full max-w-md shadow-2xl border border-white/10 bg-black/60 backdrop-blur-xl rounded-[32px] overflow-hidden relative z-10">
        <CardHeader className="text-center pt-12 pb-6">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/20 shadow-[0_0_30px_rgba(0,238,255,0.1)]">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline font-bold text-white tracking-tighter uppercase">Admin Access</CardTitle>
          <CardDescription className="text-white/40 uppercase tracking-[0.3em] text-[9px] mt-2">Orbit Authentication System</CardDescription>
        </CardHeader>
        <CardContent className="px-10 pb-12">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/40 text-[9px] uppercase tracking-widest ml-1 font-bold">Admin Identifier</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="admin@arpanghosh.dev" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl text-white focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" id="password-label" className="text-white/40 text-[9px] uppercase tracking-widest ml-1 font-bold">Secure Passphrase</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl text-white focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>
            <Button 
              type="submit" 
              className="w-full h-14 bg-primary hover:bg-primary/80 text-black rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg shadow-primary/20 active:scale-95"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Authorize Login"
              )}
            </Button>
          </form>
          <div className="mt-8 text-center">
            <p className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-bold">Encrypted Connection Established</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
