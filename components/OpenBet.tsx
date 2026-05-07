"use client";
import React, { useState } from 'react';
import { 
    IoShareSocialOutline, IoReloadOutline, 
    IoPlayCircleOutline, IoTimeOutline, IoChevronUpOutline 
} from 'react-icons/io5';
import GlobalFooter from './GlobalFooter';

const OpenBetPage = () => {
  const [bets, setBets] = useState([
    {
      id: 1,
      type: "Multiple",
      isLive: true,
      count: 2,
      isExpanded: false, // Start closed to show the new layout
      fixtures: [
        {
          id: 101,
          icon: <IoPlayCircleOutline className="text-blue-500 text-[28px]" />,
          market: "Under 141.5 @ 1.57",
          type: "Over/Under (incl. overtime) 141.5",
          teams: "Adrm Maringa vs Vera Cruz Campinas",
          time: "Final | 58:74",
        },
        {
          id: 102,
          icon: <IoTimeOutline className="text-gray-400 text-[28px]" />,
          market: "Under 157.5 @ 1.62",
          type: "Over/Under (incl. overtime) 157.5",
          teams: "Pioneros del Avila vs Guaiqueries De Margarita",
          time: "06/05 23:00",
        }
      ],
      stake: "0.10",
      potWin: "0.26",
      cashoutValue: null,
    },
    {
      id: 2,
      type: "Multiple",
      isLive: true,
      count: 3,
      isExpanded: false,
      fixtures: [
        {
          id: 103,
          icon: <IoPlayCircleOutline className="text-blue-500 text-[28px]" />,
          market: "Over 2.5 @ 1.80",
          teams: "Club Malvin vs Defensor Sporting",
          time: "Live",
        }
      ],
      stake: "0.40",
      potWin: "1.20",
      cashoutValue: "0.05",
    }
  ]);

  const toggleExpand = (id: number) => {
    setBets(bets.map(bet => 
      bet.id === id ? { ...bet, isExpanded: !bet.isExpanded } : bet
    ));
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex flex-col pb-28" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* --- HEADER --- */}
      <header className="bg-[#2D333D] px-4 py-3 flex justify-end items-center">
        <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=100" 
              className="w-5 h-5 rounded-full object-cover border border-gray-400" 
              alt="pfp"
            />
            <span className="text-[#FFD700] text-sm tabular-nums tracking-wide">GHS 0.30</span>
        </div>
      </header>

      {/* --- TABS --- */}
      <div className="flex w-full bg-[#525966] sticky top-0 z-30">
        <button className="flex-1 py-4 bg-white text-black font-medium text-[15px]">
          Open Bets (6)
        </button>
        <button className="flex-1 py-4 text-white/80 font-normal text-[15px]">
          Bet History
        </button>
      </div>

      {/* --- FILTERS --- */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white border-b border-gray-100 overflow-x-auto no-scrollbar">
        <button className="px-5 py-1.5 bg-[#424A54] text-white text-xs font-normal rounded-sm shrink-0 uppercase tracking-wider">All</button>
        <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-normal rounded-sm shrink-0 uppercase">Cashout Available</button>
        <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-normal rounded-sm shrink-0 uppercase">Live Games</button>
      </div>

      {/* --- BET LIST --- */}
      <main className="flex-grow p-3 space-y-3">
        {bets.map((bet) => (
          <div key={bet.id} className="bg-white border border-gray-200 shadow-sm transition-all overflow-hidden">
            
            {/* 1. TOP HEADER */}
            <div 
              className={`p-4 flex justify-between items-center ${bet.isExpanded ? 'border-b border-gray-100' : ''}`}
              onClick={() => toggleExpand(bet.id)}
            >
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-medium text-black tracking-tight">{bet.type}</span>
                {bet.isLive && (
                  <span className="px-1.5 py-0.5 bg-[#E8F5E9] text-[#34A853] text-[10px] font-medium uppercase rounded-sm">
                    Live
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 text-[#34A853]">
                <div className="flex items-center gap-1.5 text-[11px] font-normal">
                  <IoReloadOutline /> Rebet
                </div>
                <IoShareSocialOutline size={18} className="text-gray-400" />
              </div>
            </div>

            {/* 2. EXPANDED CONTENT */}
            {bet.isExpanded ? (
              <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 space-y-7">
                  {bet.fixtures.map((f) => (
                    <div key={f.id} className="flex items-start gap-4">
                      <div className="shrink-0 pt-0.5">{f.icon}</div>
                      <div className="flex-grow space-y-1">
                        <h5 className="text-[14px] text-gray-900 font-normal tracking-tight flex items-center gap-1">
                          <span className="text-[10px]">⚽</span> {f.market}
                        </h5>
                        <p className="text-[12px] text-gray-400 font-normal leading-none">{f.type}</p>
                        <p className="text-[14px] text-gray-800 font-normal leading-tight py-1">
                          {f.teams}
                        </p>
                        <p className="text-[12px] text-gray-400 font-normal tabular-nums">{f.time}</p>
                      </div>
                    </div>
                  ))}

                  <div 
                    onClick={(e) => { e.stopPropagation(); toggleExpand(bet.id); }} 
                    className="flex items-center justify-end gap-1.5 text-[13px] text-gray-400 font-normal cursor-pointer py-1"
                  >
                    Hide Match Details <IoChevronUpOutline size={16} />
                  </div>
                </div>

                <div className="p-4 border-t border-dashed border-gray-200 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-sm font-normal">
                      <span className="text-gray-500">Stake</span>
                      <span className="text-black font-normal tabular-nums">{bet.stake}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-normal">
                      <span className="text-gray-500">Pot. Win</span>
                      <span className="text-black font-normal tabular-nums">{bet.potWin}</span>
                    </div>
                  </div>

                  <button className={`w-full py-4 text-[11px] font-normal uppercase tracking-widest border transition-all ${
                    bet.cashoutValue 
                    ? 'bg-[#34A853] text-white border-transparent' 
                    : 'bg-[#EFEFEF] text-gray-400 border-gray-100 cursor-not-allowed'
                  }`}>
                    {bet.cashoutValue ? `Cashout GHS ${bet.cashoutValue}` : 'Cashout Unavailable'}
                  </button>
                </div>
              </div>
            ) : (
              /* 3. CLOSED PREVIEW (Teams in the middle) */
              <div 
                className="px-4 pb-4 flex items-end justify-between animate-in fade-in duration-300"
                onClick={() => toggleExpand(bet.id)}
              >
                 <div className="flex flex-col flex-grow pr-4 overflow-hidden">
                    {/* --- TEAM NAMES DISPLAYED IN THE MIDDLE --- */}
                    <h4 className="text-[15px] font-normal text-gray-800 truncate">
                      {bet.fixtures[0]?.teams || "Match Details..."}
                    </h4>
                    <div className="flex items-center gap-1 text-sm text-gray-400 font-normal">
                      <span>Stake</span>
                      <span className="text-black">{bet.stake}</span>
                    </div>
                 </div>

                 <div className="shrink-0">
                    <button className="bg-[#EFEFEF] px-4 py-3 text-[10px] text-gray-400 font-normal uppercase tracking-tight">
                        {bet.cashoutValue ? `Cashout GHS ${bet.cashoutValue}` : 'Cashout Unavailable'}
                    </button>
                 </div>
              </div>
            )}
          </div>
        ))}
      </main>

      <GlobalFooter />

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        .no-scrollbar::-webkit-scrollbar { display: none; }
        * { border-radius: 0 !important; }
        img[alt="pfp"] { border-radius: 9999px !important; }
      `}</style>
    </div>
  );
};

export default OpenBetPage;