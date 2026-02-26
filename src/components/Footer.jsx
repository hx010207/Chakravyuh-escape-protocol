import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black py-12 border-t border-primary/20 relative overflow-hidden z-10">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <span className="material-icons text-2xl text-primary">security</span>
                        <span className="font-display font-black text-lg tracking-widest text-white">CHAKRAVYUH</span>
                    </div>
                    <p className="text-xs opacity-50 font-mono leading-relaxed">
                        © 2026 JAIN UNIVERSITY CYBERSECURITY CELL.<br/>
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
