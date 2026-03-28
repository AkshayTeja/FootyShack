'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Zap, Users, Crown } from 'lucide-react';

const clubs = [
  'FC Bangalore',
  'Bangalore City FC',
  'Koramangala United',
  'HSR Athletic',
  'Indiranagar Stars',
  'Whitefield Warriors',
];

const localities = [
  'HSR Layout',
  'Whitefield',
  'Indiranagar',
  'Jayanagar',
  'MG Road',
  'Koramangala',
  'Hebbal',
  'Marathahalli',
];

export default function Home() {
  const [email, setEmail] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedClub, setSelectedClub] = useState('');
  const [selectedLocality, setSelectedLocality] = useState('');

  const handleGetAccess = () => {
    if (email) {
      setIsDialogOpen(true);
    }
  };

  const handleCompleteSignup = () => {
    // In a real app, this would save the data
    console.log('Signup complete:', { email, selectedClub, selectedLocality });
    setIsDialogOpen(false);
    setEmail('');
    setSelectedClub('');
    setSelectedLocality('');
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background with Bokeh Orbs */}
      <div className="fixed inset-0 z-0">
        <div className="geometric-pattern absolute inset-0 z-10" />
        
        {/* Bokeh Orbs - Cyan */}
        <div className="bokeh-cyan absolute w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: 'radial-gradient(circle, #00F2FF, transparent)', top: '-10%', left: '5%' }} />
        <div className="bokeh-cyan absolute w-72 h-72 rounded-full blur-3xl opacity-15" style={{ background: 'radial-gradient(circle, #00F2FF, transparent)', bottom: '20%', right: '10%' }} />
        
        {/* Bokeh Orbs - Violet */}
        <div className="bokeh-violet absolute w-80 h-80 rounded-full blur-3xl opacity-15" style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', top: '30%', right: '5%' }} />
        <div className="bokeh-violet absolute w-64 h-64 rounded-full blur-3xl opacity-10" style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', bottom: '10%', left: '15%' }} />
      </div>

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/20 backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-500 flex items-center justify-center">
            <span className="text-black font-bold text-lg">⚽</span>
          </div>
          <span className="text-xl font-bold glow-cyan">FootyShack</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full border-2 border-cyan-400/50 flex items-center justify-center text-cyan-400 text-sm font-semibold hover:border-cyan-400 hover:bg-cyan-400/10 transition-all">
            P
          </button>
          <Button className="bg-purple-500 hover:bg-purple-600 text-white px-6" onClick={() => setIsDialogOpen(true)}>
            Login
          </Button>
        </div>
      </nav>

      {/* Content Container */}
      <div className="relative z-20 pt-24 pb-20">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center min-h-screen gap-8 px-4">
          <div className="max-w-4xl text-center space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight neon-text" style={{ textShadow: '0 0 30px rgba(255, 255, 255, 0.3), 0 0 60px rgba(0, 242, 255, 0.2)' }}>
              THE PITCH IS YOURS.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
              Your Club. Your Locality. Your Voice. Join the exclusive Bangalore Football Hub.
            </p>
          </div>

          {/* CTA Card */}
          <div className="glass-card p-8 w-full max-w-md space-y-4 backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-white/10 border text-white placeholder:text-gray-500 focus:border-cyan-400/50 focus:ring-cyan-400/20"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleGetAccess();
                }}
              />
              <Button
                onClick={handleGetAccess}
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-6 rounded-lg transition-all duration-300 glow-cyan shadow-lg hover:shadow-cyan-400/50"
              >
                Get Early Access
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card-hover p-8 group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-400/20 flex items-center justify-center border border-cyan-400/30 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/30 transition-all">
                  <Users className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-cyan-400">Hyper-Local War Rooms</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Connect with fellow fans in Indiranagar, Koramangala, and HSR instantly. Build your neighborhood football community.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card-hover p-8 group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30 group-hover:border-purple-500/50 group-hover:bg-purple-500/30 transition-all">
                  <Zap className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-xl font-bold text-purple-500">Categorized Real-Time Chat</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Dedicated &apos;Club Houses&apos; and massive &apos;Tournament Hubs&apos; powered by Supabase Realtime for instant conversations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card-hover p-8 group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-amber-600/20 flex items-center justify-center border border-amber-600/30 group-hover:border-amber-600/50 group-hover:bg-amber-600/30 transition-all">
                  <Crown className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-amber-500">Democratic Captaincy</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Vote for your monthly Club Captain in our secure, gamified &apos;Vault&apos;. Every voice matters.
              </p>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Popular Neighborhoods</h2>
            <p className="text-gray-400">Join communities across Bangalore</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['HSR Layout', 'Whitefield', 'Indiranagar', 'Jayanagar', 'MG Road'].map((neighborhood) => (
              <button
                key={neighborhood}
                className="px-6 py-3 rounded-full border-2 border-cyan-400/50 text-cyan-400 font-medium hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/30"
              >
                {neighborhood}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Onboarding Modal */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="glass-card border-white/10 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">Complete Your Profile</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Favorite Club</label>
              <Select value={selectedClub} onValueChange={setSelectedClub}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select your club" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/10">
                  {clubs.map((club) => (
                    <SelectItem key={club} value={club} className="text-white hover:bg-white/10">
                      {club}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">Bangalore Locality</label>
              <Select value={selectedLocality} onValueChange={setSelectedLocality}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select your locality" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/10">
                  {localities.map((locality) => (
                    <SelectItem key={locality} value={locality} className="text-white hover:bg-white/10">
                      {locality}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleCompleteSignup}
              disabled={!selectedClub || !selectedLocality}
              className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 glow-cyan"
            >
              Join FootyShack
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
