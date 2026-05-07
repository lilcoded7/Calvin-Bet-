"use client";
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoSearchOutline, IoVolumeHighOutline, IoChevronForward } from 'react-icons/io5';
import BetSlipModal from './BetSlipModal';
import GlobalFooter from './GlobalFooter';

const FEATURED_CARDS = [
  { 
    id: 1, 
    league: "Libertadores", 
    home: "Ind. Rivadavia", 
    away: "Fluminense FC", 
    hLogo: "https://via.placeholder.com/40/0000FF/FFFFFF?text=IR", 
    aLogo: "https://via.placeholder.com/40/FF0000/FFFFFF?text=FF", 
    time: "00:30", 
    date: "07/05", 
    odds: [2.35, 3.10, 3.33] 
  },
  { 
    id: 2, 
    league: "Premier League", 
    home: "Liverpool", 
    away: "Chelsea", 
    hLogo: "https://via.placeholder.com/40/FF0000/FFFFFF?text=LFC", 
    aLogo: "https://via.placeholder.com/40/0000FF/FFFFFF?text=CFC", 
    time: "11:30", 
    date: "09/05", 
    odds: [1.89, 4.05, 3.79] 
  }
];

const LIVE_MATCHES = [
  { id: 101, home: "Cusco FC", away: "Estudiantes", score: [1, 0], time: "37:31", odds: [1.47, 4.10, 8.00] },
  { id: 102, home: "Deportivo La Guaira", away: "Caracas FC", score: [1, 0], time: "37:07", odds: [1.65, 2.50, 6.75] },
];

const HIGHLIGHT_MATCHES = [
  {
    id: 201,
    date: "08/05 Friday",
    time: "19:00",
    id_code: "38842",
    league: "Spain - LaLiga",
    home: "Levante",
    away: "Osasuna",
    odds: [2.63, 3.35, 2.92],
    isBestOdds: true,
  }
];

const SportsPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="bg-[#f4f4f4] min-h-screen flex flex-col overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* --- STICKY HEADER --- */}
      <header className="sticky top-0 z-[60] bg-white px-4 py-2 flex items-center justify-between border-b border-gray-100 shadow-sm">
        <h1 className="text-[#E7303A] font-medium text-2xl tracking-tighter italic">SportyBet</h1>
        <div className="flex items-center gap-2">
          <IoSearchOutline size={20} className="text-gray-500 mr-1" />
          <button className="px-3 py-1.5 border border-[#E7303A] text-[#E7303A] text-[11px] font-medium uppercase">Join Now</button>
          <button className="px-4 py-1.5 bg-[#E7303A] text-white text-[11px] font-medium uppercase shadow-sm">Log in</button>
        </div>
      </header>

      {/* --- TICKER --- */}
      <div className="bg-white px-4 py-1.5 border-b border-gray-50 flex items-center gap-2">
        <IoVolumeHighOutline className="text-[#34A853] shrink-0" size={14} />
        <p className="text-[10px] text-gray-500 truncate font-normal">
          s***7 won <span className="text-[#34A853]">GHS 488.00</span> in Red-Black
        </p>
      </div>

      {/* --- SCROLLABLE TABS --- */}
      <div className="bg-white border-b overflow-x-auto no-scrollbar px-4 py-2 flex gap-2 sticky top-[49px] z-50">
        {["TODAY'S FOOTBALL", "NEXT 3 HOURS", "EUROPA LEAGUE", "TOP LEAGUES"].map((tab, idx) => (
          <button key={tab} className={`px-3 py-2 border text-[10px] font-medium tracking-tight shrink-0 transition-all ${idx === 0 ? 'border-[#34A853] bg-[#f0faf3] text-[#34A853]' : 'border-gray-100 text-gray-500'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* --- FEATURED SECTION --- */}
      <section className="bg-white p-4 mb-2">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-medium text-base text-gray-900 tracking-tight">Featured</h2>
          <div className="flex gap-4 text-[#34A853] text-[10px] uppercase font-medium">
            <span className="border-b-2 border-[#34A853] pb-0.5">Matches</span>
            <span className="text-gray-300">Games</span>
          </div>
        </div>
        
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 snap-x">
          {FEATURED_CARDS.map((m) => (
            <div key={m.id} className="min-w-[260px] bg-white border border-gray-100 rounded-lg shadow-sm p-3 snap-center">
              <div className="flex items-center gap-2 text-[9px] text-[#34A853] font-medium mb-3 uppercase">
                <span className="bg-[#E7303A] text-white px-1 rounded-sm text-[7px]">STV</span> {m.league}
              </div>
              <div className="flex justify-between items-center mb-4">
                <div className="flex flex-col items-center w-1/3">
                  <img src={m.hLogo} className="w-7 h-7 mb-1" alt="h" />
                  <span className="text-[10px] text-gray-600 font-medium leading-tight text-center truncate w-full">{m.home}</span>
                </div>
                <div className="text-center w-1/3">
                  <span className="text-[9px] text-gray-400 tabular-nums">{m.time} | {m.date}</span>
                  <div className="text-[#34A853] text-[10px] mt-0.5 font-medium italic">1X2</div>
                </div>
                <div className="flex flex-col items-center w-1/3">
                  <img src={m.aLogo} className="w-7 h-7 mb-1" alt="a" />
                  <span className="text-[10px] text-gray-600 font-medium leading-tight text-center truncate w-full">{m.away}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {m.odds.map((o, i) => (
                  <div key={i} className="bg-[#F0FAF3] py-1.5 flex justify-between px-2 items-center border border-transparent">
                    <span className="text-[9px] text-gray-400 font-medium">{i === 0 ? '1' : i === 1 ? 'X' : '2'}</span>
                    <span className="text-[#34A853] font-medium text-xs tabular-nums">{o}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- LIVE SECTION --- */}
      <section className="bg-[#1A1A1A] text-white mb-2">
        <div className="flex items-center gap-6 px-4 py-3 border-b border-gray-800">
          <h2 className="text-lg font-medium italic tracking-tighter uppercase">Live</h2>
          <div className="flex gap-5 text-gray-500 text-[10px] font-medium uppercase">
            <span className="text-[#34A853] border-b-2 border-[#34A853] pb-0.5">Football</span>
            <span>vFootball</span>
          </div>
        </div>

        <div className="divide-y divide-gray-800/40">
          {LIVE_MATCHES.map((match) => (
            <div key={match.id} className="p-4 grid grid-cols-12 gap-2 items-center">
              <div className="col-span-7">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[#34A853] text-[10px] font-medium tabular-nums">{match.time} H1</span>
                </div>
                <div className="text-[13px] space-y-1.5 font-normal">
                  <div className="flex justify-between items-center pr-3">
                    <span className="text-gray-200 truncate">{match.home}</span> 
                    <span className="text-[#34A853] font-medium text-base tabular-nums">{match.score[0]}</span>
                  </div>
                  <div className="flex justify-between items-center pr-3">
                    <span className="text-gray-200 truncate">{match.away}</span> 
                    <span className="text-[#34A853] font-medium text-base tabular-nums">{match.score[1]}</span>
                  </div>
                </div>
              </div>
              <div className="col-span-5 grid grid-cols-3 gap-1">
                {match.odds.map((odd, i) => ( 
                  <div key={i} className="bg-[#2B2B2B] h-11 flex flex-col items-center justify-center border border-white/5">
                    <span className={`text-[13px] font-medium ${i === 0 ? 'text-[#34A853]' : 'text-gray-400'} tabular-nums`}>{odd.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- HIGHLIGHTS --- */}
      <section className="bg-white flex-grow pb-28">
        <div className="flex items-center gap-8 px-4 py-3 border-b border-gray-100">
          <h2 className="text-lg font-medium text-gray-900 italic uppercase tracking-tight">Sports</h2>
          <div className="flex gap-5 text-gray-400 text-[10px] font-medium uppercase">
            <span className="text-[#34A853] border-b-2 border-[#34A853] pb-0.5">Highlights</span>
            <span>Today</span>
            <span>Countries</span>
          </div>
        </div>

        <div>
          {HIGHLIGHT_MATCHES.map((match) => (
            <div key={match.id}>
              <div className="bg-[#F8F8F8] px-4 py-1.5 text-[9px] text-gray-400 flex justify-between font-medium uppercase tracking-tight">
                <span>{match.date}</span>
                <div className="flex gap-10 mr-8 opacity-60"><span>1</span><span>X</span><span>2</span></div>
              </div>
              
              <div className="px-4 py-3 grid grid-cols-12 gap-2 border-b border-gray-50 items-center">
                <div className="col-span-5">
                   {match.isBestOdds && <span className="bg-[#E8F5E9] text-[#34A853] text-[8px] font-medium px-1.5 py-0.5 uppercase mb-1 block w-max">Best Odds</span>}
                  <div className="text-[9px] text-gray-400 mb-0.5 uppercase font-medium">{match.time} • ID {match.id_code}</div>
                  <div className="text-[13px] font-medium text-gray-800 leading-tight truncate">
                    <div>{match.home}</div>
                    <div>{match.away}</div>
                  </div>
                </div>
                <div className="col-span-7 grid grid-cols-3 gap-1">
                  {match.odds.map((odd, i) => (
                    <div key={i} className="bg-[#F0FAF3] h-12 flex items-center justify-center shadow-sm">
                      <span className="text-[15px] font-medium text-[#34A853] tabular-nums">{odd.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- BETSLIP BUTTON --- */}
      <motion.div drag dragConstraints={containerRef} className="fixed bottom-20 right-5 z-[100]">
        <div className="relative cursor-pointer active:scale-95 transition-transform" onClick={() => setModalOpen(true)}>
          <div className="bg-[#34A853] w-12 h-12 rounded-full shadow-xl flex items-center justify-center border-4 border-white">
              <span className="text-xl">📋</span>
          </div>
          <div className="absolute -top-1 -right-1 bg-[#E7303A] text-white text-[10px] font-medium w-5 h-5 rounded-full flex items-center justify-center shadow-md border-2 border-white">7</div>
        </div>
      </motion.div>

      <AnimatePresence>
        {modalOpen && <BetSlipModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>

      <GlobalFooter />

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        * { border-radius: 0 !important; }
        .rounded-lg { border-radius: 6px !important; }
        .rounded-full { border-radius: 9999px !important; }
        .rounded-sm { border-radius: 2px !important; }
      `}</style>
    </div>
  );
};

export default SportsPage;