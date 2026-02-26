import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import GlitchText from '../components/GlitchText';

const Registration = () => {
    const [formData, setFormData] = useState({
        teamName: '',
        captainName: '',
        contactNumber: '',
        email: '',
        college: '',
        tracks: {
            hackathon: false,
            ctf: false,
            combo: false
        }
    });

    const [fee, setFee] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTrackChange = (e) => {
        const { value, checked } = e.target;

        if (value === 'combo') {
             setFormData(prev => ({
                ...prev,
                tracks: { hackathon: false, ctf: false, combo: checked }
            }));
        } else {
             setFormData(prev => ({
                ...prev,
                tracks: { ...prev.tracks, [value]: checked, combo: false }
            }));
        }
    };

    useEffect(() => {
        let newFee = 0;
        if (formData.college === 'jain') {
            newFee = 0;
        } else {
            if (formData.tracks.combo) {
                newFee = 350;
            } else {
                if (formData.tracks.hackathon) newFee += 200;
                if (formData.tracks.ctf) newFee += 200;
            }
        }
        setFee(newFee);
    }, [formData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => setSubmitted(true), 1500);
    };

    if (submitted) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center px-4">
                <GlassCard className="max-w-md w-full text-center">
                    <span className="material-icons text-6xl text-primary mb-4 animate-bounce">check_circle</span>
                    <h2 className="text-2xl font-display font-bold text-white mb-2">REGISTRATION INITIATED</h2>
                    <p className="text-gray-400 font-mono text-sm mb-6">
                        Operative credentials have been encrypted and transmitted. Check your secure inbox for the mission dossier.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="text-primary hover:text-white underline">
                        [REGISTER ANOTHER SQUAD]
                    </button>
                </GlassCard>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <GlitchText text="ENLISTMENT_PORTAL" className="text-4xl md:text-5xl font-black mb-4 tracking-tighter" />
                <div className="flex items-center justify-center gap-4 text-sm opacity-70 font-mono text-primary">
                    <span className="h-[1px] w-12 bg-primary"></span>
                    <span>PROTOCOL: REGISTER_NEW_OPERATIVE</span>
                    <span className="h-[1px] w-12 bg-primary"></span>
                </div>
            </div>

            <GlassCard className="p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary">Team Name</label>
                                <input
                                    name="teamName"
                                    value={formData.teamName}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-primary/5 border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono"
                                    placeholder="ALPHA_SQUAD"
                                    type="text"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary">Captain Name</label>
                                <input
                                    name="captainName"
                                    value={formData.captainName}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-primary/5 border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono"
                                    placeholder="John Doe"
                                    type="text"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary">Contact Number</label>
                                <input
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-primary/5 border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono"
                                    placeholder="8777731539"
                                    type="tel"
                                />
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary">Email Address</label>
                                <input
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-primary/5 border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono"
                                    placeholder="operative@sector7.net"
                                    type="email"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary">College Selection</label>
                                <select
                                    name="college"
                                    value={formData.college}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-black border border-primary/30 focus:border-primary focus:ring-1 focus:ring-primary text-white p-3 text-sm font-mono appearance-none"
                                >
                                    <option value="">Select Institution</option>
                                    <option value="jain">Jain University</option>
                                    <option value="other">Other University</option>
                                    <option value="other">IIT Bangalore</option>
                                    <option value="other">NIT Surathkal</option>
                                </select>
                                {formData.college === 'jain' && (
                                    <div className="mt-2 text-xs font-bold animate-pulse">
                                        <span className="text-black bg-primary px-2 py-1">Fee Waiver: 100% (Internal)</span>
                                    </div>
                                )}
                            </div>

                            {/* Track Selection - Only show relevant options based on combo/individual */}
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary">Protocol Selection</label>
                                <div className="grid grid-cols-1 gap-3">
                                    <label className={`flex items-center gap-3 p-3 border cursor-pointer transition-colors ${formData.tracks.hackathon ? 'bg-primary/20 border-primary' : 'bg-primary/5 border-primary/30 hover:bg-primary/10'}`}>
                                        <input
                                            type="checkbox"
                                            value="hackathon"
                                            checked={formData.tracks.hackathon}
                                            onChange={handleTrackChange}
                                            disabled={formData.tracks.combo}
                                            className="text-primary focus:ring-primary bg-black border-primary"
                                        />
                                        <span className="text-xs font-mono text-white">Cyber Hackathon (₹200)</span>
                                    </label>

                                    <label className={`flex items-center gap-3 p-3 border cursor-pointer transition-colors ${formData.tracks.ctf ? 'bg-primary/20 border-primary' : 'bg-primary/5 border-primary/30 hover:bg-primary/10'}`}>
                                        <input
                                            type="checkbox"
                                            value="ctf"
                                            checked={formData.tracks.ctf}
                                            onChange={handleTrackChange}
                                            disabled={formData.tracks.combo}
                                            className="text-primary focus:ring-primary bg-black border-primary"
                                        />
                                        <span className="text-xs font-mono text-white">Capture The Flag (₹200)</span>
                                    </label>

                                    <label className={`flex items-center gap-3 p-3 border cursor-pointer transition-colors ${formData.tracks.combo ? 'bg-primary/20 border-primary shadow-[0_0_10px_rgba(0,255,65,0.2)]' : 'bg-primary/5 border-primary/30 hover:bg-primary/10'}`}>
                                        <input
                                            type="checkbox"
                                            value="combo"
                                            checked={formData.tracks.combo}
                                            onChange={handleTrackChange}
                                            className="text-primary focus:ring-primary bg-black border-primary"
                                        />
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-white uppercase">Combo Pack (Best Value)</span>
                                            <span className="text-[10px] text-primary">₹350 (Full Access)</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-primary/20">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="text-right md:text-left">
                                <p className="text-xs uppercase tracking-widest opacity-60 text-primary">Total Assessment</p>
                                <p className="text-3xl font-display font-black text-white glow-text">₹{fee}</p>
                            </div>
                            <button type="submit" className="w-full md:w-auto px-12 py-4 bg-primary text-black font-display font-black hover:bg-white hover:tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(0,255,65,0.5)]">
                                INITIALIZE REGISTRATION
                            </button>
                        </div>
                        <p className="text-[10px] opacity-50 mt-4 font-mono leading-relaxed text-center md:text-left">
                             By submitting this form, you acknowledge that you will abide by the rules of the Maze. Unauthorized access or breach attempts outside the sandbox will lead to disqualification.
                        </p>
                    </div>
                </form>
            </GlassCard>

            <div className="mt-12 flex justify-between items-center text-[10px] opacity-40 font-mono tracking-[0.2em]">
                <div>STATUS: TERMINAL_READY</div>
                <div className="flex gap-4">
                    <span>LAT: 12.9716° N</span>
                    <span>LONG: 77.5946° E</span>
                </div>
            </div>
        </div>
    );
};

export default Registration;
