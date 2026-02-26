import React from 'react';
import GlitchText from '../components/GlitchText';
import GlassCard from '../components/GlassCard';

const Workshop = () => {
    return (
        <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto pb-20">
             <div className="text-center mb-16">
                <GlitchText text="ELITE WORKSHOPS" className="text-4xl md:text-6xl font-black mb-4 tracking-tighter" />
                <p className="text-primary/70 font-mono">Master the tools of the trade.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                <GlassCard className="group hover:bg-primary/5 transition-colors">
                    <div className="mb-4">
                        <span className="material-icons text-4xl text-primary mb-2">bug_report</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-primary transition-colors">Advanced Pentesting</h3>
                    <p className="text-gray-400 font-mono mb-6 text-sm leading-relaxed">
                        Deep dive into network exploitation, privilege escalation, and active directory attacks. Learn to think like an adversary to better defend your infrastructure.
                    </p>
                    <button className="text-primary border border-primary px-6 py-3 hover:bg-primary hover:text-black transition-all font-bold uppercase text-xs tracking-widest">Register Interest</button>
                </GlassCard>
                 <GlassCard className="group hover:bg-primary/5 transition-colors">
                    <div className="mb-4">
                        <span className="material-icons text-4xl text-primary mb-2">fingerprint</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-primary transition-colors">Forensic Analysis</h3>
                    <p className="text-gray-400 font-mono mb-6 text-sm leading-relaxed">
                        Digital evidence recovery, memory forensics, and malware reverse engineering. Uncover the traces left behind by sophisticated attackers.
                    </p>
                    <button className="text-primary border border-primary px-6 py-3 hover:bg-primary hover:text-black transition-all font-bold uppercase text-xs tracking-widest">Register Interest</button>
                </GlassCard>
            </div>
        </div>
    );
};
export default Workshop;
