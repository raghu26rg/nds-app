import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Menu, X } from 'lucide-react';

export const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-transparent text-text-primary font-primary relative">
      {/* Mobile Header Block */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-16 bg-bg-surface border-b border-border z-30 flex items-center justify-between px-4">
         <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#FF4757] italic">NDS</h1>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-text-primary hover:text-accent transition-colors">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
         </button>
      </div>

      <Sidebar isOpen={isMobileMenuOpen} closeMobileMenu={() => setIsMobileMenuOpen(false)} />
      
      <main className="flex-1 overflow-x-hidden overflow-y-auto w-full relative z-10 pt-16 md:pt-0">
        {children}
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
         <div 
           className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
           onClick={() => setIsMobileMenuOpen(false)}
         />
      )}
    </div>
  );
};
