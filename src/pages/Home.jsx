import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import GlassCard from '../components/GlassCard';

const Home = () => {
    // Countdown Timer Logic
    const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, mins: 45 });

    useEffect(() => {
        const timer = setInterval(() => {
            // Simple decrement for demo
            setTimeLeft(prev => {
                let { days, hours, mins } = prev;
                if (mins > 0) mins--;
                else {
                    mins = 59;
                    if (hours > 0) hours--;
                    else {
                        hours = 23;
                        if (days > 0) days--;
                    }
                }
                return { days, hours, mins };
            });
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    // Maze Rotation Logic (Parallax)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        setMousePos({
            x: (e.clientX - window.innerWidth / 2) / 50,
            y: (e.clientY - window.innerHeight / 2) / 50
        });
    };

    return (
        <div className="min-h-screen relative" onMouseMove={handleMouseMove}>
            {/* Hero Section */}
            <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden pt-20">
                {/* 3D Maze Element */}
                <div
                    className="absolute top-1/2 left-1/2 w-[600px] h-[600px] pointer-events-none opacity-20 md:opacity-40 transition-transform duration-100 ease-out"
                    style={{ transform: `translate(-50%, -50%) perspective(1000px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)` }}
                >
                    {/* Outer Ring */}
                    <div className="absolute inset-0 border-[4px] border-primary rounded-full shadow-[0_0_20px_#00FF41,inset_0_0_20px_#00FF41] animate-spin-slow"
                         style={{ background: 'repeating-radial-gradient(circle, transparent, transparent 20px, rgba(0, 255, 65, 0.05) 22px)' }}></div>
                    {/* Middle Ring */}
                    <div className="absolute inset-[15%] border-[2px] border-primary rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }}></div>
                    {/* Inner Ring */}
                    <div className="absolute inset-[30%] border-[8px] border-dashed border-primary/50 rounded-full animate-spin-slow" style={{ animationDuration: '10s' }}></div>
                    {/* Center Chest Placeholder */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse">
                        <span className="material-icons text-6xl text-primary drop-shadow-[0_0_20px_rgba(0,255,65,0.8)]">inventory_2</span>
                    </div>
                </div>

                <div className="relative z-10 space-y-8">
                    <div className="inline-block bg-primary/10 border border-primary/30 px-4 py-1 animate-pulse">
                        <p className="text-[10px] tracking-[0.4em] uppercase text-primary">Mission Live In: {String(timeLeft.days).padStart(2,'0')}:{String(timeLeft.hours).padStart(2,'0')}:{String(timeLeft.mins).padStart(2,'0')}</p>
                    </div>

                    <GlitchText text="CHAKRAVYUH" className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter" />
                    <h2 className="text-xl md:text-2xl text-white font-display tracking-widest uppercase">The Escape Protocol</h2>

                    <p className="max-w-xl mx-auto text-primary/80 font-mono text-sm md:text-base leading-relaxed bg-black/50 p-4 rounded backdrop-blur-sm border-l-2 border-primary">
                        "Enter if you dare, Exit if you can." <br/>
                        Decode the maze, breach the firewall, and claim the bounty.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                        <Link to="/register">
                            <button className="bg-primary text-black px-8 py-4 font-display font-black text-lg hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,255,65,0.4)] uppercase tracking-widest">
                                [Initialize Sequence]
                            </button>
                        </Link>
                        <Link to="/auction">
                            <button className="border border-primary text-primary px-8 py-4 font-mono font-bold text-lg hover:bg-primary/10 transition-all uppercase tracking-widest">
                                Access Terminal
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Decorative Code Fragments */}
                <div className="absolute bottom-10 left-10 hidden lg:block opacity-40 text-[10px] text-left font-mono">
                    <div>// PROTOCOL_v4.0.2</div>
                    <div>// ENCRYPTION: AES-256-GCM</div>
                    <div>// STATUS: BREACH_DETECTED</div>
                </div>
                <div className="absolute bottom-10 right-10 hidden lg:block opacity-40 text-[10px] text-right font-mono">
                    <div>01000101 01011000 01001001 01010100</div>
                    <div>01001110 01001111 01010100 00100000</div>
                    <div>01000110 01001111 01010101 01001110</div>
                </div>
            </section>

            {/* Tracks Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto relative z-10" id="tracks">
                <div className="flex flex-col items-center mb-16">
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tighter uppercase text-white">Operation Modules</h2>
                    <div className="h-1 w-24 bg-primary shadow-[0_0_10px_#00FF41]"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Link to="/ctf-arena">
                        <GlassCard className="h-full group hover:bg-primary/5 cursor-pointer flex flex-col">
                            <div className="mb-6 flex justify-between items-start">
                                <span className="material-icons text-5xl text-primary/50 group-hover:text-primary transition-colors duration-500">flag</span>
                                <span className="text-xs opacity-40 font-mono text-primary">0x01_CTF</span>
                            </div>
                            <h3 className="font-display text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">CAPTURE THE FLAG</h3>
                            <p className="text-gray-400 mb-8 text-sm leading-relaxed group-hover:text-gray-300 flex-grow">
                                Navigate through cryptic puzzles, reverse engineering, and network vulnerabilities. Find the hidden string to breach the system.
                            </p>
                            <div className="flex items-center gap-2 text-xs font-bold text-primary group-hover:translate-x-2 transition-transform mt-auto">
                                INITIALIZE_BYPASS <span className="material-icons text-sm">chevron_right</span>
                            </div>
                        </GlassCard>
                    </Link>

                    <Link to="/hackathon">
                        <GlassCard className="h-full group hover:bg-primary/5 cursor-pointer border-primary flex flex-col">
                            <div className="absolute top-0 right-0 bg-primary text-black text-[10px] px-2 py-0.5 font-bold">RECOMMENDED</div>
                            <div className="mb-6 flex justify-between items-start">
                                <span className="material-icons text-5xl text-primary/50 group-hover:text-primary transition-colors duration-500">code</span>
                                <span className="text-xs opacity-40 font-mono text-primary">0x02_HACK</span>
                            </div>
                            <h3 className="font-display text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">CYBER HACKATHON</h3>
                            <p className="text-gray-400 mb-8 text-sm leading-relaxed group-hover:text-gray-300 flex-grow">
                                24 hours to build innovative defensive tools or offensive frameworks. Turn your concepts into reality under high-pressure scenarios.
                            </p>
                            <div className="flex items-center gap-2 text-xs font-bold text-primary group-hover:translate-x-2 transition-transform mt-auto">
                                INITIALIZE_BUILD <span className="material-icons text-sm">chevron_right</span>
                            </div>
                        </GlassCard>
                    </Link>

                    <Link to="/workshop">
                        <GlassCard className="h-full group hover:bg-primary/5 cursor-pointer flex flex-col">
                            <div className="mb-6 flex justify-between items-start">
                                <span className="material-icons text-5xl text-primary/50 group-hover:text-primary transition-colors duration-500">school</span>
                                <span className="text-xs opacity-40 font-mono text-primary">0x03_WS</span>
                            </div>
                            <h3 className="font-display text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">ELITE WORKSHOPS</h3>
                            <p className="text-gray-400 mb-8 text-sm leading-relaxed group-hover:text-gray-300 flex-grow">
                                Learn from the masters of the dark web. Hands-on sessions covering the latest in cybersecurity, AI, and blockchain forensics.
                            </p>
                            <div className="flex items-center gap-2 text-xs font-bold text-primary group-hover:translate-x-2 transition-transform mt-auto">
                                INITIALIZE_INTEL <span className="material-icons text-sm">chevron_right</span>
                            </div>
                        </GlassCard>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
