"use client";
import React from 'react';
import { 
  IoSearchOutline, 
  IoChevronDown, 
  IoHomeOutline, 
  IoHeartOutline,
  IoVolumeHighOutline
} from 'react-icons/io5';
import GlobalFooter from './GlobalFooter';

function GamesPage() {
  const topGames = [
    { id: 1, name: 'Aviator', img: 'https://images.unsplash.com/photo-1517404215738-15263e9f9178?q=80&w=400', color: 'bg-[#E41B23]' },
    { id: 2, name: 'Sporty Jet', img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=400', label: 'RAIN 🌧️' },
    { id: 3, name: 'Sporty Hero', img: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=400' },
    { id: 4, name: "Spin Da' Bottle", img: 'https://images.unsplash.com/photo-1595764430415-e21b43d29144?q=80&w=400' },
    { id: 5, name: 'Hot To Burn', img: 'https://images.unsplash.com/photo-1519074063297-4051f1591d53?q=80&w=400' },
    { id: 6, name: 'Chicken Route', img: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?q=80&w=400' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex flex-col pb-24" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* --- RED HEADER --- */}
      <header className="bg-[#E41B23] px-4 py-3 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-white text-xl font-black italic tracking-tighter">Sporty<span className="bg-white text-[#E41B23] px-1 ml-1 rounded-sm not-italic">GAMES</span></h1>
        <div className="flex items-center gap-2 bg-black/10 px-3 py-1.5 rounded-full border border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=100" 
              className="w-5 h-5 rounded-full object-cover" 
              alt="pfp"
            />
            <span className="text-white text-sm font-medium">GHS 0.20</span>
        </div>
      </header>

      {/* --- WINNER TICKER --- */}
      <div className="bg-[#E8F5E9] px-4 py-2 flex items-center gap-2 border-b border-gray-200">
          <IoVolumeHighOutline className="text-[#34A853] shrink-0" />
          <p className="text-[11px] text-gray-700 font-medium truncate">
            s***7 won <span className="text-[#34A853] font-bold">GHS 488.00</span> in Red-Black
          </p>
          <button className="bg-[#34A853] text-white text-[10px] px-2 py-0.5 rounded-full font-bold ml-auto uppercase tracking-tighter">Play</button>
      </div>

      {/* --- SEARCH & NAVIGATION --- */}
      <div className="p-4 flex gap-3">
        <div className="flex-grow relative">
          <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input 
            type="text" 
            placeholder="Search games" 
            className="w-full bg-white border border-gray-200 py-2.5 pl-10 pr-4 rounded-md text-sm outline-none focus:ring-1 focus:ring-[#E41B23]"
          />
        </div>
        <button className="bg-[#E8F5E9] px-4 py-2 rounded-md flex items-center gap-2 text-[#34A853] text-sm font-bold shrink-0">
          <IoHomeOutline />
          Home
          <IoChevronDown />
        </button>
      </div>

      {/* --- MAIN CAROUSEL --- */}
      <div className="px-4 mb-6">
        <div className="relative rounded-xl overflow-hidden shadow-lg border-2 border-white">
          <img 
            src="https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=800" 
            alt="Promo Banner" 
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
            <div className="bg-[#34A853] w-max px-3 py-1 text-[10px] text-white font-black italic rounded-tr-xl absolute top-0 left-0">
              GAMES OF THE WEEK
            </div>
            <button className="bg-[#34A853] text-white font-black px-6 py-2 rounded-sm w-max self-center mt-4 uppercase text-xs">Play Now</button>
          </div>
        </div>
        {/* Carousel Indicators */}
        <div className="flex justify-center gap-1.5 mt-3">
            {[1,2,3,4,5].map((i) => (
                <div key={i} className={`h-1.5 rounded-full ${i === 2 ? 'w-4 bg-[#34A853]' : 'w-1.5 bg-gray-300'}`} />
            ))}
        </div>
      </div>

      {/* --- TOP GAMES GRID --- */}
      <section className="px-4">
        <h3 className="text-black text-[15px] font-black mb-4 tracking-tight">Top 6 Games in Ghana</h3>
        
        <div className="grid grid-cols-3 gap-3">
          {topGames.map((game) => (
            <div key={game.id} className="relative aspect-square rounded-lg overflow-hidden shadow-sm border border-gray-100 bg-white group active:scale-95 transition-transform">
              <img src={game.img} alt={game.name} className="w-full h-full object-cover" />
              
              {/* Ranking Badge */}
              <div className="absolute top-0 left-0 w-7 h-7 bg-[#E41B23] flex items-center justify-center font-black text-white text-lg rounded-br-lg italic shadow-md z-10">
                {game.id}
              </div>

              {/* Like Button */}
              <button className="absolute top-1.5 right-1.5 p-1 text-white drop-shadow-lg z-10">
                <IoHeartOutline size={20} />
              </button>

              {/* Rain Label for Jet */}
              {game.label && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-black/60 px-2 py-0.5 rounded-full text-[8px] text-white font-black whitespace-nowrap z-10 border border-white/20">
                      {game.label}
                  </div>
              )}

              {/* Game Title Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
                  <p className="text-white text-[10px] font-black italic uppercase text-center leading-tight truncate">
                    {game.name}
                  </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GlobalFooter />

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
        * { border-radius: 0 !important; }
        .rounded-xl { border-radius: 0.75rem !important; }
        .rounded-lg { border-radius: 0.5rem !important; }
        .rounded-md { border-radius: 0.375rem !important; }
        .rounded-full { border-radius: 9999px !important; }
        .rounded-sm { border-radius: 0.125rem !important; }
        .rounded-br-lg { border-top-right-radius: 0 !important; border-bottom-left-radius: 0 !important; border-bottom-right-radius: 0.5rem !important; }
        .rounded-tr-xl { border-bottom-right-radius: 0.75rem !important; }
      `}</style>
    </div>
  );
}

export default GamesPage;