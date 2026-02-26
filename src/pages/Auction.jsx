import React, { useState } from 'react';

const Auction = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [accessKey, setAccessKey] = useState('SIA-77-9001-X');
    const [password, setPassword] = useState('password');

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock authentication
        if (accessKey && password) {
            setIsLoggedIn(true);
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="h-screen flex flex-col items-center justify-center p-6 relative z-10 pt-20">
                <div className="w-full max-w-2xl border border-primary shadow-[0_0_20px_rgba(0,255,65,0.2),inset_0_0_10px_rgba(0,255,65,0.1)] bg-black/90 p-8 rounded-lg backdrop-blur-md">
                    <div className="flex items-center gap-2 mb-8 border-b border-primary/30 pb-4">
                        <span className="material-icons text-3xl text-primary">terminal</span>
                        <h1 className="font-display text-xl font-bold tracking-widest uppercase text-white shadow-[0_0_8px_rgba(0,255,65,0.8)]">Secure Access Node v4.0.1</h1>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2 font-mono">
                            <p className="text-xs opacity-70 uppercase tracking-tighter text-primary">System ID: AUTH_GATE_ALPHA</p>
                            <p className="text-sm text-gray-300">Connecting to Strategic Intelligence Auction backend...</p>
                            <p className="text-primary-dim">[SUCCESS] Connection established via encrypted tunnel.</p>
                        </div>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="group">
                                <label className="block text-xs mb-1 opacity-70 text-primary">ACCESS_KEY</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50">&gt;</span>
                                    <input
                                        className="w-full bg-black border border-primary/50 p-3 pl-8 focus:border-primary outline-none transition-all font-mono text-white"
                                        placeholder="ENTER KEY"
                                        type="text"
                                        value={accessKey}
                                        onChange={(e) => setAccessKey(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="group">
                                <label className="block text-xs mb-1 opacity-70 text-primary">PASSWORD_HASH</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50">&gt;</span>
                                    <input
                                        className="w-full bg-black border border-primary/50 p-3 pl-8 focus:border-primary outline-none transition-all font-mono text-white"
                                        placeholder="ENTER SECRET"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-primary text-black font-bold py-4 hover:bg-white transition-all uppercase tracking-widest font-display flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(0,255,65,0.4)]">
                                <span className="material-icons group-hover:rotate-12 transition-transform">lock_open</span>
                                Initialize Session
                            </button>
                        </form>
                        <div className="flex justify-between text-[10px] opacity-40 pt-4 font-mono text-primary">
                            <span>IP: 192.168.1.104</span>
                            <span>ENCRYPTION: AES-256-GCM</span>
                            <span>STATUS: READY</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto pb-20 flex flex-col h-full">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border border-primary p-4 bg-black/80 backdrop-blur-md shadow-[0_0_20px_rgba(0,255,65,0.2)]">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 border border-primary flex items-center justify-center bg-primary/10">
                        <span className="material-icons text-3xl text-primary">shield</span>
                    </div>
                    <div>
                        <h2 className="font-display font-black text-lg text-white shadow-[0_0_8px_rgba(0,255,65,0.8)]">OPERATIVE_042</h2>
                        <p className="text-[10px] opacity-60 font-mono tracking-widest uppercase text-primary">Strategic Intelligence Auction // Active Session</p>
                    </div>
                </div>
                <div className="flex gap-8 items-center bg-primary/5 px-6 py-2 border-l border-primary/20">
                    <div className="text-right">
                        <p className="text-[10px] opacity-50 uppercase text-gray-400">Balance</p>
                        <p className="font-display text-2xl font-black text-primary">2,450 <span className="text-xs font-mono opacity-70">CTF</span></p>
                    </div>
                    <div className="h-10 w-[1px] bg-primary/20"></div>
                    <div className="text-right">
                        <p className="text-[10px] opacity-50 uppercase text-gray-400">Modules Owned</p>
                        <p className="font-display text-2xl font-black text-primary">12</p>
                    </div>
                </div>
            </header>

            <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 flex flex-col gap-6">
                    <div className="flex items-center justify-between border-b border-primary/30 pb-2">
                        <h3 className="font-display text-sm tracking-widest uppercase flex items-center gap-2 text-white">
                            <span className="material-icons text-sm text-primary">shopping_cart</span>
                            Available Intelligence Modules
                        </h3>
                        <div className="flex gap-2">
                            <span className="text-[10px] bg-primary text-black px-2 py-0.5 font-bold animate-pulse">LIVE_MARKET</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border border-primary p-4 bg-primary/5 hover:bg-primary/10 transition-colors group cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                                <span className="material-icons text-primary">data_object</span>
                            </div>
                            <p className="text-[10px] opacity-50 mb-1 text-gray-400">CODE: XA-442</p>
                            <h4 className="font-bold text-lg mb-2 text-white">NETWORK_DECRYPTOR_V3</h4>
                            <p className="text-xs text-primary/70 mb-4">Advanced packet sniffing module for WPA3-Enterprise handshake interception.</p>
                            <div className="flex justify-between items-center border-t border-primary/20 pt-4">
                                <span className="font-display text-sm text-primary font-bold">COST: 450 CTF</span>
                                <button className="text-[10px] border border-primary text-primary px-3 py-1 hover:bg-primary hover:text-black transition-all font-bold">PURCHASE_HINT</button>
                            </div>
                        </div>

                        <div className="border border-primary p-4 bg-black group cursor-pointer relative overflow-hidden shadow-[0_0_10px_rgba(0,255,65,0.1)]">
                            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                                <span className="material-icons text-primary">memory</span>
                            </div>
                            <p className="text-[10px] opacity-50 mb-1 text-gray-400">CODE: OM-901</p>
                            <h4 className="font-bold text-lg mb-2 text-white">ZERO_DAY_EXPLOIT_KIT</h4>
                            <p className="text-xs text-primary/70 mb-4">Kernel-level privilege escalation script for Linux architectures (x64).</p>
                            <div className="flex justify-between items-center border-t border-primary/20 pt-4">
                                <span className="font-display text-sm text-primary font-bold">COST: 1,200 CTF</span>
                                <button className="text-[10px] border border-primary text-primary px-3 py-1 hover:bg-primary hover:text-black transition-all font-bold">PURCHASE_HINT</button>
                            </div>
                        </div>

                        <div className="border border-white/20 p-4 bg-black group cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                                <span className="material-icons text-white">psychology</span>
                            </div>
                            <p className="text-[10px] opacity-50 mb-1 text-gray-400">CODE: H-INF-01</p>
                            <h4 className="font-bold text-lg mb-2 text-white">SOCIAL_ENG_DATABASE</h4>
                            <p className="text-xs text-gray-400 mb-4">Full profile analysis of target organization board members.</p>
                            <div className="flex justify-between items-center border-t border-white/10 pt-4">
                                <span className="font-display text-sm text-white font-bold">COST: 300 CTF</span>
                                <button className="text-[10px] border border-white text-white px-3 py-1 hover:bg-white hover:text-black transition-all font-bold">PURCHASE_HINT</button>
                            </div>
                        </div>

                        <div className="border border-primary/10 p-4 bg-black/40 grayscale relative overflow-hidden opacity-50">
                            <div className="absolute inset-0 flex items-center justify-center z-10">
                                <span className="material-icons text-4xl opacity-50 text-white">lock</span>
                            </div>
                            <p className="text-[10px] opacity-30 mb-1 text-gray-500">CODE: ???-???</p>
                            <h4 className="font-bold text-lg mb-2 opacity-30 text-white">QUANTUM_BREACH_V1</h4>
                            <p className="text-xs text-primary/30 mb-4">Requires Clearance Level 5 to view details or bid on this intelligence.</p>
                            <div className="flex justify-between items-center border-t border-primary/10 pt-4 opacity-30">
                                <span className="font-display text-sm text-primary font-bold">COST: 5,000 CTF</span>
                                <button className="text-[10px] border border-primary/20 text-primary px-3 py-1 cursor-not-allowed font-bold" disabled>LOCKED</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="border border-primary bg-black/60 p-6 flex flex-col h-full shadow-[0_0_15px_rgba(0,255,65,0.1)]">
                        <h3 className="font-display text-sm mb-6 flex items-center gap-2 border-b border-primary/30 pb-2 uppercase tracking-widest text-white">
                            <span className="material-icons text-sm text-primary">history</span>
                            Transaction Log
                        </h3>
                        <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2 text-[11px] font-mono">
                            <div className="flex justify-between items-start gap-4">
                                <span className="text-green-500 font-bold">[+800]</span>
                                <span className="flex-1 text-primary/70">CHALLENGE: 'SQL_INJECT_MASTER' SOLVED</span>
                                <span className="opacity-30 text-gray-400">12:45</span>
                            </div>
                            <div className="flex justify-between items-start gap-4">
                                <span className="text-red-500 font-bold">[-150]</span>
                                <span className="flex-1 text-primary/70">PURCHASED: MODULE 'REVERSE_SHELL_A'</span>
                                <span className="opacity-30 text-gray-400">12:30</span>
                            </div>
                            <div className="flex justify-between items-start gap-4 border-l-2 border-primary/30 pl-2">
                                <span className="text-primary/50">[SYS]</span>
                                <span className="flex-1 text-primary/50">AUCTION POOL UPDATED: 14 NEW HINTS</span>
                                <span className="opacity-30 text-gray-400">12:01</span>
                            </div>
                            <div className="flex justify-between items-start gap-4">
                                <span className="text-green-500 font-bold">[+50]</span>
                                <span className="flex-1 text-primary/70">BONUS: EARLY BREACH REWARD</span>
                                <span className="opacity-30 text-gray-400">11:55</span>
                            </div>
                        </div>
                        <div className="mt-8 p-4 bg-primary/10 border border-primary/30 rounded">
                            <h4 className="text-[10px] uppercase mb-2 font-bold tracking-widest text-primary">System Broadcast</h4>
                            <p className="text-xs text-primary/80 leading-relaxed italic animate-pulse">
                                "The next tier of encrypted modules will be released in 00:42:15. Ensure sufficient CTF balance for bidding."
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Auction;
