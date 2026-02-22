"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { signOut } from 'firebase/auth';
import { collection, doc, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  Loader2, LogOut, User, Settings, Image as ImageIcon, Save, Plus, Trash2, Sparkles, LayoutDashboard, Briefcase, ExternalLink
} from 'lucide-react';
import { generateAboutContent } from '@/ai/flows/generate-about-content';
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function AdminDashboard() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  // Firestore Data Fetching
  const profileRef = useMemoFirebase(() => doc(firestore, "userProfile", "arpanGhoshProfile"), [firestore]);
  const { data: profileData, isLoading: profileLoading } = useDoc(profileRef);

  const [profile, setProfile] = useState({
    name: '', title: '', aboutMe: '', profileImageUrl: '', contactEmail: '',
    githubUrl: '', facebookUrl: '', instagramUrl: '', experienceYears: 0, projectsCount: 0,
    heroMainImageUrl: '', heroBubble1Url: '', heroBubble2Url: ''
  });

  const skillsQuery = useMemoFirebase(() => query(collection(firestore, "skills"), orderBy("displayOrder", "asc")), [firestore]);
  const { data: skills } = useCollection(skillsQuery);

  const galleryQuery = useMemoFirebase(() => query(collection(firestore, "galleryImages"), orderBy("displayOrder", "asc")), [firestore]);
  const { data: gallery } = useCollection(galleryQuery);

  const projectsQuery = useMemoFirebase(() => query(collection(firestore, "projects"), orderBy("displayOrder", "asc")), [firestore]);
  const { data: projects } = useCollection(projectsQuery);

  useEffect(() => {
    if (profileData) setProfile({ ...profileData });
  }, [profileData]);

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/admin/login');
  }, [user, isUserLoading, router]);

  const handleSaveProfile = () => {
    setSaving(true);
    const data = { ...profile, id: "arpanGhoshProfile", lastUpdatedAt: new Date().toISOString() };
    setDocumentNonBlocking(profileRef, data, { merge: true });
    toast({ title: "Success", description: "Profile systems updated successfully." });
    setSaving(false);
  };

  const handleAddProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const id = Date.now().toString();
    const data = {
      id,
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      imageUrl: formData.get('imageUrl') as string,
      demoLink: formData.get('demoLink') as string,
      technologies: (formData.get('tech') as string).split(',').map(t => t.trim()),
      displayOrder: (projects?.length || 0) + 1
    };
    setDocumentNonBlocking(doc(firestore, "projects", id), data, { merge: false });
    toast({ title: "Project Launched", description: "Your new project is now in orbit." });
    (e.target as HTMLFormElement).reset();
  };

  if (isUserLoading || profileLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0b0d]">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white">
      <header className="border-b border-white/5 bg-black/60 backdrop-blur-xl py-6 px-12 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,238,255,0.1)]">
            <LayoutDashboard className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-md font-bold uppercase tracking-[0.2em]">Orbit Control</h1>
            <span className="text-[10px] text-white/40 uppercase tracking-widest">Admin Dashboard</span>
          </div>
        </div>
        <Button variant="ghost" onClick={() => signOut(auth)} className="text-white/40 hover:text-destructive transition-colors uppercase text-[10px] font-bold tracking-widest">
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </header>

      <main className="container mx-auto py-12 px-8 max-w-7xl">
        <Tabs defaultValue="profile" className="space-y-10">
          <TabsList className="bg-white/5 border-white/5 p-2 rounded-[24px] h-auto flex flex-wrap gap-2 backdrop-blur-md">
            <TabsTrigger value="profile" className="rounded-2xl px-8 py-4 data-[state=active]:bg-primary data-[state=active]:text-black font-bold transition-all uppercase text-[10px] tracking-widest">Profile</TabsTrigger>
            <TabsTrigger value="projects" className="rounded-2xl px-8 py-4 data-[state=active]:bg-primary data-[state=active]:text-black font-bold transition-all uppercase text-[10px] tracking-widest">Projects</TabsTrigger>
            <TabsTrigger value="skills" className="rounded-2xl px-8 py-4 data-[state=active]:bg-primary data-[state=active]:text-black font-bold transition-all uppercase text-[10px] tracking-widest">Skills</TabsTrigger>
            <TabsTrigger value="gallery" className="rounded-2xl px-8 py-4 data-[state=active]:bg-primary data-[state=active]:text-black font-bold transition-all uppercase text-[10px] tracking-widest">Gallery</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-white/5 border-white/5 text-white rounded-[40px] p-10 backdrop-blur-lg">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Full Identity Name</Label>
                  <Input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="bg-white/5 h-14 rounded-2xl border-white/10 focus:border-primary" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Professional Mission Title</Label>
                  <Input value={profile.title} onChange={e => setProfile({...profile, title: e.target.value})} className="bg-white/5 h-14 rounded-2xl border-white/10 focus:border-primary" />
                </div>
                
                {/* Hero Images Control */}
                <div className="space-y-3 md:col-span-2">
                  <h3 className="text-primary font-bold uppercase tracking-widest text-xs mt-4 mb-2">Home Page Hero Images</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[9px] uppercase tracking-widest text-white/40">Main Center Image URL</Label>
                      <Input value={profile.heroMainImageUrl} onChange={e => setProfile({...profile, heroMainImageUrl: e.target.value})} className="bg-white/5 h-12 rounded-xl border-white/10 text-xs" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[9px] uppercase tracking-widest text-white/40">Orbit Bubble 1 URL</Label>
                      <Input value={profile.heroBubble1Url} onChange={e => setProfile({...profile, heroBubble1Url: e.target.value})} className="bg-white/5 h-12 rounded-xl border-white/10 text-xs" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[9px] uppercase tracking-widest text-white/40">Orbit Bubble 2 URL</Label>
                      <Input value={profile.heroBubble2Url} onChange={e => setProfile({...profile, heroBubble2Url: e.target.value})} className="bg-white/5 h-12 rounded-xl border-white/10 text-xs" />
                    </div>
                  </div>
                </div>

                {/* Social Links Control */}
                <div className="space-y-3 md:col-span-2">
                  <h3 className="text-primary font-bold uppercase tracking-widest text-xs mt-4 mb-2">Social Network Uplinks</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[9px] uppercase tracking-widest text-white/40">Facebook URL</Label>
                      <Input value={profile.facebookUrl} onChange={e => setProfile({...profile, facebookUrl: e.target.value})} className="bg-white/5 h-12 rounded-xl border-white/10 text-xs" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[9px] uppercase tracking-widest text-white/40">GitHub URL</Label>
                      <Input value={profile.githubUrl} onChange={e => setProfile({...profile, githubUrl: e.target.value})} className="bg-white/5 h-12 rounded-xl border-white/10 text-xs" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[9px] uppercase tracking-widest text-white/40">Instagram URL</Label>
                      <Input value={profile.instagramUrl} onChange={e => setProfile({...profile, instagramUrl: e.target.value})} className="bg-white/5 h-12 rounded-xl border-white/10 text-xs" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Service Experience (Years)</Label>
                  <Input type="number" value={profile.experienceYears} onChange={e => setProfile({...profile, experienceYears: Number(e.target.value)})} className="bg-white/5 h-14 rounded-2xl border-white/10 focus:border-primary" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Profile Image URL (Navbar/About)</Label>
                  <Input value={profile.profileImageUrl} onChange={e => setProfile({...profile, profileImageUrl: e.target.value})} className="bg-white/5 h-14 rounded-2xl border-white/10 focus:border-primary" />
                </div>
              </div>
              <div className="mt-10 space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">About Me / Bio Data</Label>
                  <Button variant="outline" size="sm" onClick={async () => {
                    setAiLoading(true);
                    const res = await generateAboutContent({ existingAboutContent: profile.aboutMe, tone: 'professional' });
                    setProfile({...profile, aboutMe: res.generatedAboutContent});
                    setAiLoading(false);
                  }} className="text-primary border-primary/20 bg-primary/5 hover:bg-primary/10 rounded-xl uppercase text-[9px] font-bold tracking-widest">
                    {aiLoading ? <Loader2 className="animate-spin" /> : <Sparkles className="w-3 h-3 mr-2" />} AI Refine
                  </Button>
                </div>
                <Textarea value={profile.aboutMe} onChange={e => setProfile({...profile, aboutMe: e.target.value})} className="bg-white/5 min-h-[200px] rounded-2xl border-white/10 focus:border-primary" />
              </div>
              <Button onClick={handleSaveProfile} className="w-full mt-12 h-16 bg-primary text-black font-black uppercase tracking-[0.3em] rounded-[24px] text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
                Synchronize Profile Systems
              </Button>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-white/5 border-white/5 text-white rounded-[40px] p-10 space-y-12 backdrop-blur-lg">
              <form onSubmit={handleAddProject} className="grid md:grid-cols-2 gap-8 p-10 bg-black/40 rounded-[32px] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Plus size={80} />
                </div>
                <Input name="name" placeholder="Mission Name" required className="bg-white/5 h-14 rounded-2xl border-white/10" />
                <Input name="imageUrl" placeholder="Image URL (Direct link)" required className="bg-white/5 h-14 rounded-2xl border-white/10" />
                <Input name="demoLink" placeholder="Live Access Link" className="bg-white/5 h-14 rounded-2xl border-white/10" />
                <Input name="tech" placeholder="Technologies (Comma separated)" className="bg-white/5 h-14 rounded-2xl border-white/10" />
                <Textarea name="description" placeholder="Mission Briefing & Description" className="bg-white/5 col-span-full rounded-2xl border-white/10" required />
                <Button type="submit" className="bg-primary text-black col-span-full h-14 rounded-2xl font-black uppercase tracking-widest text-md hover:scale-[1.01] transition-all">
                  Initiate New Launch
                </Button>
              </form>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects?.map(p => (
                  <div key={p.id} className="group flex flex-col p-6 bg-white/5 rounded-[32px] border border-white/10 hover:border-primary/40 transition-all">
                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 border border-white/5">
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg uppercase tracking-tight">{p.name}</h4>
                        <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest">{p.technologies?.join(' • ')}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => deleteDocumentNonBlocking(doc(firestore, "projects", p.id))} className="text-white/20 hover:text-destructive hover:bg-destructive/10 rounded-xl transition-all">
                        <Trash2 size={20} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <Card className="bg-white/5 border-white/5 text-white rounded-[40px] p-10 space-y-10 backdrop-blur-lg">
               <div className="flex flex-col md:flex-row gap-6">
                 <Input id="skillName" placeholder="New Technical Asset (e.g. React)" className="bg-white/5 h-14 rounded-2xl border-white/10 flex-1" />
                 <Button onClick={() => {
                   const input = document.getElementById('skillName') as HTMLInputElement;
                   if(!input.value) return;
                   const id = input.value.toLowerCase().replace(/\s/g, '-');
                   setDocumentNonBlocking(doc(firestore, "skills", id), { id, name: input.value, proficiencyLevel: "Expert", displayOrder: skills?.length || 0 }, { merge: false });
                   input.value = '';
                   toast({ title: "Asset Integrated", description: "Your tech stack expanded." });
                 }} className="bg-primary text-black px-12 h-14 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                   Register Asset
                 </Button>
               </div>
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                 {skills?.map(s => (
                   <div key={s.id} className="flex items-center justify-between px-6 py-4 bg-white/5 border border-white/10 rounded-2xl hover:border-primary/40 group transition-all">
                     <span className="text-[10px] font-bold uppercase tracking-widest">{s.name}</span>
                     <button onClick={() => deleteDocumentNonBlocking(doc(firestore, "skills", s.id))} className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-destructive transition-all">
                       <Trash2 size={14} />
                     </button>
                   </div>
                 ))}
               </div>
             </Card>
          </TabsContent>

          <TabsContent value="gallery" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-white/5 border-white/5 text-white rounded-[40px] p-10 space-y-10 backdrop-blur-lg">
              <div className="grid md:grid-cols-2 gap-6">
                <Input id="galUrl" placeholder="Direct Image URL (PNG/JPG)" className="bg-white/5 h-14 rounded-2xl border-white/10" />
                <Button onClick={() => {
                   const url = (document.getElementById('galUrl') as HTMLInputElement).value;
                   if(!url) return;
                   const id = Date.now().toString();
                   setDocumentNonBlocking(doc(firestore, "galleryImages", id), { id, imageUrl: url, displayOrder: gallery?.length || 0 }, { merge: false });
                   (document.getElementById('galUrl') as HTMLInputElement).value = '';
                   toast({ title: "Image Synced", description: "Orbit visuals updated." });
                }} className="bg-primary text-black h-14 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                  Add to Gallery
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {gallery?.map(img => (
                  <div key={img.id} className="relative aspect-square rounded-[24px] overflow-hidden group border border-white/5">
                    <img src={img.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-sm">
                      <Button variant="destructive" size="icon" onClick={() => deleteDocumentNonBlocking(doc(firestore, "galleryImages", img.id))} className="rounded-xl">
                        <Trash2 size={20} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
