import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BinaryRain from './BinaryRain';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-background-dark text-white relative font-mono overflow-x-hidden">
             {/* Background Effects */}
             <BinaryRain />
             <div className="fixed inset-0 pointer-events-none z-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,65,0.05),transparent_70%)]"></div>

             {/* Content */}
             <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow pt-20">
                    {children}
                </main>
                <Footer />
             </div>

             {/* Scanlines Overlay */}
             <div className="scanline fixed inset-0 pointer-events-none z-50 opacity-10 h-full w-full"></div>
        </div>
    );
};
export default Layout;
