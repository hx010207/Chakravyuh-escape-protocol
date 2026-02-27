import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm border-b border-primary/30">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <NavLink to="/" className="flex items-center gap-3 group">
                    <span className="material-icons text-3xl text-primary group-hover:animate-spin-slow">terminal</span>
                    <span className="font-display font-black text-xl tracking-widest text-primary group-hover:text-white transition-colors">CHAKRAVYUH</span>
                </NavLink>

                <nav className="hidden md:flex gap-8 font-display text-xs uppercase tracking-widest">
                    {/* Only Home and Register links */}
                    <NavLink to="/" className={({isActive}) => isActive ? "text-primary border-b border-primary" : "text-white hover:text-primary transition-colors"}>[HOME]</NavLink>
                </nav>

                <NavLink to="/register">
                    <button className="bg-primary text-black px-5 py-2 font-display font-bold text-xs hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,65,0.4)] hover:shadow-[0_0_25px_rgba(0,255,65,0.6)] uppercase tracking-wider rounded-none">
                        [REGISTER]
                    </button>
                </NavLink>

                 <button className="md:hidden text-primary border border-primary/30 p-2 rounded-none">
                    <span className="material-icons">menu</span>
                </button>
            </div>
        </header>
    );
};
export default Navbar;
