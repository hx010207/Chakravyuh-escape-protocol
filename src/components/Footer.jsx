import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black py-16 border-t border-primary/20 relative overflow-hidden z-10">
            {/* 3D Podium Simulation */}
            <div className="max-w-4xl mx-auto px-6 mb-20 text-center relative">
                 <h3 className="font-display text-2xl font-bold mb-12 uppercase tracking-widest text-white glitch-text">Prize Pool Allocation</h3>

                 <div className="flex justify-center items-end gap-4 md:gap-8 h-64">
                    {/* 2nd Place */}
                    <div className="w-1/3 h-1/2 bg-surface-dark border border-primary/30 flex flex-col items-center justify-center p-4 relative group hover:-translate-y-2 transition-transform shadow-[0_0_15px_rgba(0,255,65,0.1)]">
                        <span className="material-icons text-4xl text-gray-400 mb-2">emoji_events</span>
                        <div className="text-xl md:text-2xl font-mono font-bold text-gray-300">₹6,000</div>
                        <div className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mt-2">2nd Place</div>
                    </div>

                    {/* 1st Place */}
                    <div className="w-1/3 h-3/4 bg-primary/10 border-2 border-primary flex flex-col items-center justify-center p-4 relative group hover:-translate-y-4 transition-transform shadow-[0_0_30px_rgba(0,255,65,0.3)] z-10">
                         <div className="absolute -top-4 bg-primary text-black px-3 py-1 text-xs font-bold uppercase tracking-widest animate-pulse">CHAMPION</div>
                         <span className="material-icons text-6xl text-yellow-400 mb-4 drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]">emoji_events</span>
                         <div className="text-2xl md:text-4xl font-mono font-bold text-white">₹10,000</div>
                         <div className="text-xs uppercase tracking-widest text-primary font-bold mt-2">1st Place</div>
                    </div>

                    {/* 3rd Place */}
                    <div className="w-1/3 h-1/3 bg-surface-dark border border-primary/30 flex flex-col items-center justify-center p-4 relative group hover:-translate-y-2 transition-transform shadow-[0_0_15px_rgba(0,255,65,0.1)]">
                         <span className="material-icons text-4xl text-amber-700 mb-2">emoji_events</span>
                         <div className="text-lg md:text-xl font-mono font-bold text-gray-400">₹4,000</div>
                         <div className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mt-2">3rd Place</div>
                    </div>
                 </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center border-t border-primary/10 pt-8">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <span className="material-icons text-2xl text-primary">security</span>
                        <span className="font-display font-black text-lg tracking-widest text-white">CHAKRAVYUH</span>
                    </div>
                    <p className="text-xs opacity-50 font-mono leading-relaxed">
                        © 2024 JAIN UNIVERSITY CYBERSECURITY CELL.<br/>
                        ALL SYSTEMS OPERATIONAL.
                    </p>
                </div>

                <div className="flex flex-col md:items-end gap-3 font-mono text-sm">
                    <div className="flex items-center gap-3 text-primary/80 hover:text-primary transition-colors cursor-pointer">
                         <span className="material-icons text-sm">person</span>
                         <span>Dr. Sunanda Das: <span className="text-white">8777731539</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-primary/60 hover:text-primary transition-colors cursor-pointer">
                         <span className="material-icons text-sm">location_on</span>
                         <span>Jain University FET Campus, Bangalore</span>
                    </div>
                     <div className="flex gap-4 mt-2">
                        <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><span className="material-icons">terminal</span></a>
                        <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><span className="material-icons">public</span></a>
                        <a href="#" className="opacity-50 hover:opacity-100 transition-opacity"><span className="material-icons">shield</span></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
