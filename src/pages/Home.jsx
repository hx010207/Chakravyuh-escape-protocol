import React from 'react';
import { Link } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import GlassCard from '../components/GlassCard';

const Home = () => {
    return (
        <div className="min-h-screen relative pt-20 flex flex-col items-center">
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center px-4 py-20 relative z-10 space-y-8 w-full max-w-7xl">
                <div className="inline-block bg-primary/10 border border-primary px-4 py-1 animate-pulse">
                    <p className="text-[10px] tracking-[0.4em] uppercase text-primary">2nd Week of February 2026</p>
                </div>

                <GlitchText text="CHAKRAVYUH: THE ESCAPE PROTOCOL" className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter text-white" />

                <h2 className="text-xl md:text-2xl text-primary font-display tracking-widest uppercase border-b-2 border-primary pb-2">
                    Enter if you dare, Exit if you can
                </h2>

                <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">
                    Format: Hybrid (Virtual + On-Campus at Jain University)
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                    <Link to="/register">
                        <button className="bg-primary text-black px-12 py-4 font-display font-black text-lg hover:bg-white transition-all shadow-[0_0_20px_rgba(0,255,65,0.4)] uppercase tracking-widest border border-transparent hover:border-black rounded-none">
                            REGISTER NOW
                        </button>
                    </Link>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 px-6 w-full max-w-7xl space-y-12">
                <div className="grid md:grid-cols-2 gap-8">
                    <GlassCard className="p-8 hover:bg-primary/5 transition-colors border border-primary">
                        <h3 className="font-display text-2xl font-bold mb-4 text-primary uppercase">Cybersecurity Workshop</h3>
                        <p className="text-gray-300 font-mono text-sm leading-relaxed">
                            Hands-on sessions covering the latest in cybersecurity, AI, and blockchain forensics. Learn from industry experts and master the tools of the trade.
                        </p>
                    </GlassCard>

                    <GlassCard className="p-8 hover:bg-primary/5 transition-colors border border-primary">
                        <h3 className="font-display text-2xl font-bold mb-4 text-primary uppercase">Secure Systems Hackathon</h3>
                        <p className="text-gray-300 font-mono text-sm leading-relaxed">
                            24 hours to build innovative defensive tools or offensive frameworks. Turn your concepts into reality under high-pressure scenarios.
                        </p>
                    </GlassCard>

                    <GlassCard className="p-8 hover:bg-primary/5 transition-colors border border-primary">
                        <h3 className="font-display text-2xl font-bold mb-4 text-primary uppercase">Cyber Escape Challenge (CTF)</h3>
                        <p className="text-gray-300 font-mono text-sm leading-relaxed">
                            Navigate through cryptic puzzles, reverse engineering, and network vulnerabilities. Find the hidden string to breach the system.
                        </p>
                    </GlassCard>

                    <GlassCard className="p-8 hover:bg-primary/5 transition-colors border border-primary">
                        <h3 className="font-display text-2xl font-bold mb-4 text-primary uppercase">Hybrid Cyber Escape Hunt</h3>
                        <p className="text-gray-300 font-mono text-sm leading-relaxed">
                            A unique blend of virtual challenges and on-campus physical clues. Solve the digital maze to unlock the physical vault.
                        </p>
                    </GlassCard>
                </div>
            </section>

            {/* Prize Section */}
            <section className="py-16 px-6 w-full max-w-4xl text-center">
                <h2 className="font-display text-3xl font-bold mb-8 uppercase tracking-widest text-white border-b border-primary inline-block pb-2">Prize Pool</h2>

                <div className="border border-primary bg-black">
                    <div className="grid grid-cols-2 border-b border-primary p-4 font-display font-bold text-primary bg-primary/10 uppercase tracking-widest">
                        <div className="text-left">Position</div>
                        <div className="text-right">Prize Amount</div>
                    </div>
                    <div className="grid grid-cols-2 p-4 border-b border-primary/30 font-mono text-white hover:bg-primary/5 transition-colors">
                        <div className="text-left flex items-center gap-2"><span className="material-icons text-yellow-400">emoji_events</span> 1st Prize</div>
                        <div className="text-right font-bold text-xl">₹10,000</div>
                    </div>
                    <div className="grid grid-cols-2 p-4 border-b border-primary/30 font-mono text-white hover:bg-primary/5 transition-colors">
                        <div className="text-left flex items-center gap-2"><span className="material-icons text-gray-400">emoji_events</span> 2nd Prize</div>
                        <div className="text-right font-bold text-xl">₹6,000</div>
                    </div>
                    <div className="grid grid-cols-2 p-4 font-mono text-white hover:bg-primary/5 transition-colors">
                        <div className="text-left flex items-center gap-2"><span className="material-icons text-amber-700">emoji_events</span> 3rd Prize</div>
                        <div className="text-right font-bold text-xl">₹4,000</div>
                    </div>
                </div>
            </section>

            {/* Sponsors Section (Placeholder) */}
            <section className="py-16 px-6 w-full max-w-7xl text-center mb-20">
                <h2 className="font-display text-3xl font-bold mb-12 uppercase tracking-widest text-white border-b border-primary inline-block pb-2">Sponsors</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-32 border border-dashed border-primary/50 flex items-center justify-center bg-primary/5 hover:bg-primary/10 transition-colors group">
                            <span className="font-mono text-sm text-primary/50 group-hover:text-primary uppercase tracking-widest">Your Logo Here</span>
                        </div>
                    ))}
                </div>

                <p className="text-gray-400 font-mono text-sm">
                    Interested in sponsoring? <a href="#" className="text-primary hover:underline decoration-primary underline-offset-4">Contact us.</a>
                </p>
            </section>
        </div>
    );
};

export default Home;
