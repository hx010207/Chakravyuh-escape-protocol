import React, { useState, useEffect } from 'react';
import GlitchText from '../components/GlitchText';

const Hackathon = () => {
    // Countdown Timer Logic
    const [timeLeft, setTimeLeft] = useState({ hours: 4, mins: 32, secs: 15 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { hours, mins, secs } = prev;
                if (secs > 0) secs--;
                else {
                    secs = 59;
                    if (mins > 0) mins--;
                    else {
                        mins = 59;
                        if (hours > 0) hours--;
                        else hours = 4; // Reset for loop
                    }
                }
                return { hours, mins, secs };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen pt-20 px-4 max-w-7xl mx-auto pb-20">
            {/* Hero Section */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-20 pt-10">
                <div className="lg:w-1/2 space-y-6">
                    <div className="inline-block border border-primary px-3 py-1 rounded text-xs uppercase tracking-widest bg-primary/10 mb-2 animate-pulse">
                        System Alert: Intrusion Detected
                    </div>
                    <GlitchText text="ENTER IF YOU DARE" className="text-5xl lg:text-7xl font-display font-black leading-none uppercase tracking-tight text-white" />
                    <GlitchText text="EXIT IF YOU CAN" className="text-5xl lg:text-7xl font-display font-black leading-none uppercase tracking-tight text-primary" />

                    <p className="text-lg md:text-xl font-mono text-gray-400 max-w-xl border-l-4 border-primary pl-4">
                        Welcome to <span className="font-bold text-primary">Chakravyuh</span>. A labyrinth of secure systems designed to trap the unworthy. Only the most elite cyber-security specialists will breach the core.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-8">
                        <button className="bg-primary text-black font-display font-bold text-lg px-8 py-4 rounded hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,65,0.5)] uppercase tracking-wider flex items-center justify-center group">
                            <span className="material-icons mr-2 group-hover:animate-bounce">play_arrow</span>
                            Initialize Sequence
                        </button>
                        <button className="border border-primary text-primary hover:bg-primary/20 font-mono text-lg px-8 py-4 rounded transition-all uppercase tracking-wider flex items-center justify-center">
                            <span className="material-icons mr-2 text-sm">download</span>
                            Download Ruleset_v2.0
                        </button>
                    </div>
                </div>

                <div className="lg:w-1/2 relative flex justify-center items-center">
                     {/* Abstract Visual */}
                    <div className="relative w-80 h-80 md:w-96 md:h-96">
                        <svg className="w-full h-full stroke-primary stroke-[1] opacity-50 animate-spin-slow" viewBox="0 0 500 500">
                             <circle cx="250" cy="250" r="200" strokeDasharray="10 10" fill="none" />
                             <circle cx="250" cy="250" r="150" strokeDasharray="20 20" fill="none" />
                             <circle cx="250" cy="250" r="100" strokeDasharray="5 5" fill="none" />
                             <line x1="250" y1="50" x2="250" y2="450" />
                             <line x1="50" y1="250" x2="450" y2="250" />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black p-4 rounded-full border-2 border-primary shadow-[0_0_20px_#00FF41] z-10">
                            <span className="material-icons text-4xl text-primary animate-pulse">lock</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timer Section */}
            <div className="my-20 bg-surface-dark border-y-2 border-primary p-8 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 animate-pulse"></div>
                <div className="flex flex-col md:flex-row justify-between items-center z-10 relative">
                    <div className="text-center md:text-left mb-6 md:mb-0">
                        <h3 className="text-2xl font-display font-bold uppercase mb-2 text-white">Problem Statement Declassification</h3>
                        <p className="font-mono text-gray-400">Encrypted transmission incoming...</p>
                    </div>
                    <div className="flex gap-4 font-retro text-4xl md:text-6xl text-primary glow-text">
                        <div className="flex flex-col items-center">
                            <span>{String(timeLeft.hours).padStart(2,'0')}</span>
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">Hours</span>
                        </div>
                        <span className="animate-pulse">:</span>
                        <div className="flex flex-col items-center">
                             <span>{String(timeLeft.mins).padStart(2,'0')}</span>
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">Mins</span>
                        </div>
                        <span className="animate-pulse">:</span>
                        <div className="flex flex-col items-center">
                             <span>{String(timeLeft.secs).padStart(2,'0')}</span>
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1">Secs</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Phases Section */}
            <section className="mb-24" id="phases">
                <h2 className="text-3xl font-display font-bold text-center mb-16 uppercase tracking-wider relative inline-block left-1/2 transform -translate-x-1/2 text-white">
                    <span className="absolute -left-8 top-1/2 w-6 h-0.5 bg-primary"></span>
                    Operation Phases
                    <span className="absolute -right-8 top-1/2 w-6 h-0.5 bg-primary"></span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8 relative">
                    <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-0.5 bg-primary/30 transform -translate-x-1/2"></div>

                    {/* Phase 1 */}
                    <div className="relative bg-surface-dark p-6 border border-primary/30 rounded-lg hover:border-primary transition-colors group">
                        <div className="absolute -right-4 md:-right-12 top-8 w-8 h-8 rounded-full bg-black border-2 border-primary z-20 flex items-center justify-center md:hidden lg:flex">
                            <span className="text-xs font-bold text-primary">01</span>
                        </div>
                        <div className="flex items-start justify-between mb-4">
                            <h3 className="text-xl font-bold font-display text-primary">PHASE 1: INFILTRATION</h3>
                            <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded border border-primary/20 uppercase">Virtual</span>
                        </div>
                        <ul className="space-y-3 font-mono text-sm text-gray-300">
                            <li className="flex items-center">
                                <span className="material-icons text-primary text-sm mr-2">check_circle_outline</span>
                                Problem Statement Release
                            </li>
                            <li className="flex items-center">
                                <span className="material-icons text-primary text-sm mr-2">check_circle_outline</span>
                                Abstract Submission Deadline
                            </li>
                            <li className="flex items-center">
                                <span className="material-icons text-primary text-sm mr-2">check_circle_outline</span>
                                Top 20 Teams Shortlisted
                            </li>
                        </ul>
                        <div className="mt-4 pt-4 border-t border-dashed border-gray-700">
                            <p className="text-xs text-gray-500">STATUS: <span className="text-green-500 animate-pulse">ACTIVE</span></p>
                        </div>
                    </div>

                    {/* Phase 2 */}
                    <div className="relative bg-surface-dark p-6 border border-primary/30 rounded-lg hover:border-primary transition-colors group md:mt-24 opacity-80 hover:opacity-100">
                        <div className="absolute -left-4 md:-left-12 top-8 w-8 h-8 rounded-full bg-black border-2 border-gray-500 group-hover:border-primary z-20 flex items-center justify-center md:hidden lg:flex">
                            <span className="text-xs font-bold text-gray-500 group-hover:text-primary">02</span>
                        </div>
                        <div className="flex items-start justify-between mb-4">
                            <h3 className="text-xl font-bold font-display text-gray-500 group-hover:text-primary transition-colors">PHASE 2: EXTRACTION</h3>
                            <span className="bg-gray-800 text-gray-400 group-hover:text-primary text-xs px-2 py-1 rounded border border-gray-700 uppercase">On-Campus</span>
                        </div>
                        <ul className="space-y-3 font-mono text-sm text-gray-400 group-hover:text-gray-300">
                            <li className="flex items-center">
                                <span className="material-icons text-gray-500 group-hover:text-primary text-sm mr-2">radio_button_unchecked</span>
                                24-Hour Hackathon
                            </li>
                            <li className="flex items-center">
                                <span className="material-icons text-gray-500 group-hover:text-primary text-sm mr-2">radio_button_unchecked</span>
                                Live System Patching
                            </li>
                            <li className="flex items-center">
                                <span className="material-icons text-gray-500 group-hover:text-primary text-sm mr-2">radio_button_unchecked</span>
                                Final Pitch & Demo
                            </li>
                        </ul>
                        <div className="mt-4 pt-4 border-t border-dashed border-gray-700">
                            <p className="text-xs text-gray-500">STATUS: <span className="text-red-500">LOCKED</span></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Terminal Portal */}
            <section className="max-w-4xl mx-auto" id="portal">
                <div className="bg-gray-900 rounded-t-lg border-x-2 border-t-2 border-primary shadow-[0_0_20px_rgba(0,255,65,0.2)] overflow-hidden">
                    <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-xs font-mono text-gray-400">root@chakravyuh:~</div>
                        <div className="w-16"></div>
                    </div>
                    <div className="p-6 font-mono text-sm md:text-base min-h-[400px] flex flex-col bg-black/95 relative">
                        <div className="space-y-4 z-10">
                            <p className="text-primary"><span className="text-white">root@chakravyuh:~$</span> ./initiate_submission_protocol.sh</p>
                            <p className="text-gray-400">&gt; Loading modules... [OK]</p>
                            <p className="text-gray-400">&gt; Establishing secure connection... [OK]</p>
                            <p className="text-primary mb-4">&gt; Enter team credentials to proceed:</p>

                            <form className="space-y-4 max-w-md">
                                <div className="group">
                                    <label className="block text-primary text-xs uppercase tracking-widest mb-1">Team Name</label>
                                    <div className="flex items-center border-b border-gray-700 group-focus-within:border-primary transition-colors">
                                        <span className="text-gray-500 mr-2">&gt;</span>
                                        <input className="bg-transparent border-none text-white w-full focus:ring-0 placeholder-gray-700 outline-none py-2" placeholder="Enter team identifier" type="text"/>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-primary text-xs uppercase tracking-widest mb-1">Access Key</label>
                                    <div className="flex items-center border-b border-gray-700 group-focus-within:border-primary transition-colors">
                                        <span className="text-gray-500 mr-2">&gt;</span>
                                        <input className="bg-transparent border-none text-white w-full focus:ring-0 placeholder-gray-700 outline-none py-2" placeholder="••••••••••••" type="password"/>
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="block text-primary text-xs uppercase tracking-widest mb-1">Solution Repository (URL)</label>
                                    <div className="flex items-center border-b border-gray-700 group-focus-within:border-primary transition-colors">
                                        <span className="text-gray-500 mr-2">&gt;</span>
                                        <input className="bg-transparent border-none text-white w-full focus:ring-0 placeholder-gray-700 outline-none py-2" placeholder="https://github.com/..." type="url"/>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button className="bg-primary hover:bg-white hover:text-black text-black font-bold py-2 px-6 rounded-sm w-full sm:w-auto uppercase tracking-wider transition-colors flex items-center justify-center" type="button">
                                        <span className="material-icons text-sm mr-2">upload</span>
                                        Execute Upload
                                    </button>
                                </div>
                            </form>
                            <div className="pt-8 text-xs text-gray-600">
                                * Unauthorized access attempts will be logged and reported to Cyber-Police.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hackathon;
