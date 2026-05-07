"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const GlobalFooter = () => {
  const pathname = usePathname();

  const navItems = [
    { icon: '⚽', label: 'Sports', path: '/' },
    // { icon: '☰', label: 'AZ Menu', path: '/menu' },
    { icon: '🎮', label: 'Games', path: '/games' },
    { icon: '💰', label: 'Open Bets', path: '/bets', count: 7 },
    { icon: '👤', label: 'Me', path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-[#121212] border-t border-gray-800 flex justify-around py-4 z-[100] backdrop-blur-md bg-opacity-95 shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        
        return (
          <Link 
            href={item.path} 
            key={item.label}
            className={`flex flex-col items-center gap-1.5 relative transition-all duration-200 active:scale-90 ${
              isActive ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {/* Red Active Indicator Line */}
            {isActive && (
              <div className="absolute -top-[16px] w-12 h-1 bg-[#E7303A] shadow-[0_0_8px_#E7303A]" />
            )}

            <span className="text-2xl drop-shadow-md">{item.icon}</span>
            <span className="text-[10px] font-black uppercase tracking-[0.05em]">
              {item.label}
            </span>

            {/* Notification Badge */}
            {item.count && (
              <span className="absolute -top-2 -right-3 bg-white text-black text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-gray-600 shadow-sm animate-pulse-slow">
                {item.count}
              </span>
            )}
          </Link>
        );
      })}
      
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite;
        }
      `}</style>
    </nav>
  );
}

export default GlobalFooter;