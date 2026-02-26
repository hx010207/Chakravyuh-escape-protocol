import React from 'react';
import GlitchText from '../components/GlitchText';
import { Link } from 'react-router-dom';

const CTFArena = () => {
    return (
        <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto pb-20">
             <header className="relative overflow-hidden py-12 lg:py-20 border-b border-primary/20 mb-12">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center px-3 py-1 rounded border border-primary/40 bg-surface-dark/50 text-primary font-mono text-xs tracking-widest">
                            <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></span>
                            SYSTEM_STATUS: BREACH_IN_PROGRESS
                        </div>
                        <GlitchText text="ENTER IF YOU DARE" className="text-4xl md:text-6xl font-display font-black tracking-tighter text-white leading-tight" />

                        <p className="text-lg font-mono text-gray-400 max-w-lg border-l-2 border-primary pl-4">
                            Navigate the maze. Decode the binary. Unlock the chest. The Cyber Escape Challenge awaits the elite.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="bg-primary hover:bg-green-400 text-black font-bold py-3 px-8 rounded font-display uppercase tracking-wider transform hover:-translate-y-1 transition-all shadow-[0_0_15px_rgba(0,255,65,0.5)] flex items-center gap-2 clip-path-polygon">
                                <span className="material-icons">login</span> Initialize
                            </button>
                            <button className="bg-transparent border border-gray-600 hover:border-primary text-gray-300 hover:text-primary font-mono py-3 px-6 rounded transition-colors flex items-center gap-2">
                                <span className="material-icons text-sm">download</span> Rulebook.pdf
                            </button>
                        </div>
                    </div>
                    <div className="relative flex justify-center items-center h-80 lg:h-96">
                        <div className="absolute w-64 h-64 border-2 border-primary/30 rounded-full animate-spin-slow"></div>
                        <div className="absolute w-56 h-56 border border-dashed border-primary/50 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
                        <div className="relative z-10 animate-float">
                            <span className="material-icons text-9xl text-primary drop-shadow-[0_0_20px_rgba(0,255,65,0.8)]">vpn_key</span>
                            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Leaderboard */}
                <section className="lg:col-span-2 bg-surface-dark border border-gray-800 rounded-lg overflow-hidden shadow-lg flex flex-col h-full box-glow" id="leaderboard">
                    <div className="p-4 bg-black border-b border-gray-800 flex justify-between items-center">
                        <h2 className="font-display font-bold text-xl text-primary flex items-center gap-2">
                            <span className="material-icons">leaderboard</span> LIVE_RANKINGS
                        </h2>
                        <span className="text-xs font-mono text-gray-500 animate-pulse">● UPDATE: REAL-TIME</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-mono">
                            <thead className="bg-black/50 text-green-500/70 text-xs uppercase">
                                <tr>
                                    <th className="px-6 py-3">Rank</th>
                                    <th className="px-6 py-3">Team Alias</th>
                                    <th className="px-6 py-3">Flags</th>
                                    <th className="px-6 py-3 text-right">Score</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                <tr className="bg-primary/5 hover:bg-primary/10 transition-colors">
                                    <td className="px-6 py-4 font-bold text-red-500">#01</td>
                                    <td className="px-6 py-4 font-bold text-white">NullPointers</td>
                                    <td className="px-6 py-4 text-gray-300">12/15</td>
                                    <td className="px-6 py-4 text-right font-bold text-primary glow-text">4,500</td>
                                </tr>
                                <tr className="hover:bg-primary/5 transition-colors">
                                    <td className="px-6 py-4 text-gray-400">#02</td>
                                    <td className="px-6 py-4 text-white">BinaryBandits</td>
                                    <td className="px-6 py-4 text-gray-300">10/15</td>
                                    <td className="px-6 py-4 text-right font-bold text-primary/80">3,850</td>
                                </tr>
                                <tr className="hover:bg-primary/5 transition-colors">
                                    <td className="px-6 py-4 text-gray-400">#03</td>
                                    <td className="px-6 py-4 text-white">sudo_win</td>
                                    <td className="px-6 py-4 text-gray-300">09/15</td>
                                    <td className="px-6 py-4 text-right font-bold text-primary/80">3,200</td>
                                </tr>
                                <tr className="hover:bg-primary/5 transition-colors">
                                    <td className="px-6 py-4 text-gray-400">#04</td>
                                    <td className="px-6 py-4 text-white">RecursiveRats</td>
                                    <td className="px-6 py-4 text-gray-300">08/15</td>
                                    <td className="px-6 py-4 text-right font-bold text-primary/80">2,900</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Auction Teaser */}
                <section className="bg-black border border-primary rounded-lg overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] flex flex-col relative" id="auction">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>

                    <div className="p-4 bg-surface-dark border-b border-primary/30">
                        <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                            <span className="material-icons text-red-500 animate-pulse">shopping_cart</span> INTEL_AUCTION
                        </h2>
                        <p className="text-xs font-mono text-gray-400 mt-1">Exchange score for strategic advantages.</p>
                    </div>
                    <div className="p-4 space-y-4 overflow-y-auto">
                        <div className="group relative bg-gray-900 border border-gray-700 hover:border-primary p-3 rounded transition-all">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-white text-sm">Firewall Bypass Hint</h3>
                                <span className="bg-red-500/20 text-red-500 text-xs px-2 py-0.5 rounded font-mono border border-red-500/50">-500 PTS</span>
                            </div>
                            <p className="text-xs text-gray-400 font-mono mb-3">Reveals port structure for Challenge #04.</p>
                            <Link to="/auction">
                                <button className="w-full bg-transparent hover:bg-primary text-primary hover:text-black border border-primary text-xs font-bold py-2 rounded uppercase tracking-wider transition-colors flex items-center justify-center gap-1 group-hover:shadow-[0_0_10px_rgba(0,255,65,0.4)]">
                                    <span className="material-icons text-sm">gavel</span> Bid Now
                                </button>
                            </Link>
                        </div>
                        <div className="group relative bg-gray-900 border border-gray-700 hover:border-primary p-3 rounded transition-all">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-white text-sm">Binary Decoder Key</h3>
                                <span className="bg-red-500/20 text-red-500 text-xs px-2 py-0.5 rounded font-mono border border-red-500/50">-300 PTS</span>
                            </div>
                            <p className="text-xs text-gray-400 font-mono mb-3">Auto-decodes the header of file 'secret.bin'.</p>
                             <Link to="/auction">
                                <button className="w-full bg-transparent hover:bg-primary text-primary hover:text-black border border-primary text-xs font-bold py-2 rounded uppercase tracking-wider transition-colors flex items-center justify-center gap-1 group-hover:shadow-[0_0_10px_rgba(0,255,65,0.4)]">
                                    <span className="material-icons text-sm">gavel</span> Bid Now
                                </button>
                             </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default CTFArena;
