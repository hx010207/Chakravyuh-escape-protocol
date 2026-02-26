import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import GlitchText from '../components/GlitchText';

const Registration = () => {
    const [formData, setFormData] = useState({
        teamName: '',
        captainName: '',
        email: '',
        contactNumber: '',
        college: '',
        track: 'single' // single or combo
    });

    const [fee, setFee] = useState(0);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    useEffect(() => {
        let newFee = 0;
        if (formData.college === 'jain') {
            newFee = 0;
        } else {
            if (formData.track === 'combo') {
                newFee = 350;
            } else {
                newFee = 200;
            }
        }
        setFee(newFee);
    }, [formData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle submission logic
        console.log("Submitting:", formData);
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 max-w-4xl mx-auto flex flex-col items-center">
            <div className="text-center mb-12">
                <GlitchText text="EVENT REGISTRATION" className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-white" />
                <div className="flex items-center justify-center gap-4 text-sm opacity-70 font-mono text-primary">
                    <span className="h-[1px] w-12 bg-primary"></span>
                    <span>PROTOCOL: NEW_OPERATIVE</span>
                    <span className="h-[1px] w-12 bg-primary"></span>
                </div>
            </div>

            <GlassCard className="p-8 md:p-12 w-full border border-primary bg-black">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary font-mono">Team Name</label>
                                <input
                                    name="teamName"
                                    value={formData.teamName}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-black border border-primary focus:border-white focus:ring-0 text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono rounded-none"
                                    placeholder="ALPHA_SQUAD"
                                    type="text"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary font-mono">Captain Name</label>
                                <input
                                    name="captainName"
                                    value={formData.captainName}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-black border border-primary focus:border-white focus:ring-0 text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono rounded-none"
                                    placeholder="John Doe"
                                    type="text"
                                />
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary font-mono">Email Address</label>
                                <input
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-black border border-primary focus:border-white focus:ring-0 text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono rounded-none"
                                    placeholder="operative@sector7.net"
                                    type="email"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary font-mono">Contact Number</label>
                                <input
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full bg-black border border-primary focus:border-white focus:ring-0 text-white p-3 text-sm placeholder-primary/30 transition-all outline-none font-mono rounded-none"
                                    placeholder="8777731539"
                                    type="tel"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6 border-t border-primary/20 pt-6">
                        <div>
                            <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary font-mono">College Selection</label>
                            <select
                                name="college"
                                value={formData.college}
                                onChange={handleInputChange}
                                required
                                className="w-full bg-black border border-primary focus:border-white text-white p-3 text-sm font-mono appearance-none rounded-none"
                            >
                                <option value="">Select Institution</option>
                                <option value="jain">Jain University</option>
                                <option value="other">Other University</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest mb-2 opacity-60 text-primary font-mono">Track Selection</label>
                            <div className="flex gap-4">
                                <label className={`flex-1 p-4 border cursor-pointer transition-colors ${formData.track === 'single' ? 'bg-primary/20 border-primary' : 'bg-black border-primary/50 hover:bg-primary/10'}`}>
                                    <input
                                        type="radio"
                                        name="track"
                                        value="single"
                                        checked={formData.track === 'single'}
                                        onChange={handleInputChange}
                                        className="hidden"
                                    />
                                    <span className="block text-center font-display font-bold text-white uppercase tracking-wider">Single Track</span>
                                    <span className="block text-center text-xs text-primary mt-1 font-mono">₹200</span>
                                </label>
                                <label className={`flex-1 p-4 border cursor-pointer transition-colors ${formData.track === 'combo' ? 'bg-primary/20 border-primary shadow-[0_0_10px_rgba(0,255,65,0.2)]' : 'bg-black border-primary/50 hover:bg-primary/10'}`}>
                                    <input
                                        type="radio"
                                        name="track"
                                        value="combo"
                                        checked={formData.track === 'combo'}
                                        onChange={handleInputChange}
                                        className="hidden"
                                    />
                                    <span className="block text-center font-display font-bold text-white uppercase tracking-wider">Combo Pack</span>
                                    <span className="block text-center text-xs text-primary mt-1 font-mono">₹350</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-primary/20 flex flex-col items-center">
                        <div className="text-center mb-6">
                            <p className="text-xs uppercase tracking-widest opacity-60 text-primary font-mono">Total Fee</p>
                            <p className="text-4xl font-display font-black text-white glow-text">₹{fee}</p>
                            {formData.college === 'jain' && <span className="text-xs text-primary bg-primary/10 px-2 py-1 mt-2 inline-block font-mono border border-primary/30">FEE WAIVED (INTERNAL)</span>}
                        </div>
                        <button type="submit" className="w-full md:w-auto px-16 py-4 bg-primary text-black font-display font-black hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,255,65,0.5)] uppercase tracking-widest border border-transparent hover:border-black rounded-none">
                            SUBMIT REGISTRATION
                        </button>
                    </div>
                </form>
            </GlassCard>

            {/* Google Form Placeholder */}
            <div className="mt-16 w-full max-w-4xl">
                <h3 className="text-center font-display font-bold text-white mb-6 uppercase tracking-widest">Registration Form Preview</h3>
                <div className="w-full h-[600px] border border-dashed border-primary/50 flex items-center justify-center bg-primary/5 font-mono text-primary text-sm relative">
                    <p className="text-center p-4">
                        &lt;!-- Replace this src with actual Google Form embed link --&gt;<br/>
                        [GOOGLE FORM PLACEHOLDER CONTAINER]<br/>
                        iframe src="..." width="100%" height="100%"
                    </p>
                    {/* Placeholder for iframe structure */}
                    <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(0,255,65,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
                </div>
            </div>
        </div>
    );
};

export default Registration;
