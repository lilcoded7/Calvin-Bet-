"use client";
import React, { useState } from 'react';
import { 
  IoSettingsOutline, 
  IoChevronForward, 
  IoEyeOutline, 
  IoEyeOffOutline,
  IoFlameOutline, 
  IoPeopleOutline, 
  IoChatbubbleEllipsesOutline,
  IoGiftOutline,
  IoRepeatOutline,
  IoReceiptOutline
} from 'react-icons/io5';
import GlobalFooter from './GlobalFooter';

const ProfilePage = () => {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div 
      className="min-h-screen bg-[#111111] text-white flex flex-col pb-28"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* --- UPPER SECTION: DARK BLUE / GLASS THEME --- */}
      <section className="relative px-5 pt-10 pb-6 bg-gradient-to-b from-[#1C2C3F] via-[#121A25] to-[#111111]">
        
        {/* User Info Block */}
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=200" 
                  alt="Profile Picture" 
                  className="w-14 h-14 rounded-full border-2 border-gray-400/30 object-cover shadow-lg"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 cursor-pointer">
                  <h2 className="text-[18px] font-black tracking-tight">No Username Set</h2>
                  <IoChevronForward className="text-gray-500 text-sm" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Loyalty Tier :</span>
                  <div className="w-4 h-4 bg-[#2B2B2B] rounded-sm flex items-center justify-center border border-gray-700">
                      <span className="text-[9px] text-blue-400 font-black italic">I</span>
                  </div>
                </div>
              </div>
            </div>
            <button className="p-2 bg-white/5 rounded-full border border-white/5 active:scale-90 transition-transform">
              <IoSettingsOutline className="text-xl text-gray-300" />
            </button>
          </div>

          {/* Loyalty Progress Bar */}
          <div className="space-y-1 mb-6">
              <div className="flex justify-between items-center px-0.5">
                  <span className="text-[9px] text-gray-500 font-bold uppercase">Next Update: 11 May</span>
              </div>
              <div className="h-1 w-full bg-[#0F2218] rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-[#34A853] shadow-[0_0_8px_#34A853]" />
              </div>
          </div>

          {/* BALANCE SECTION: Labels on opposite sides */}
          <div className="flex justify-between items-end mb-6 pt-2 border-t border-white/5">
            <div>
                <p className="text-[11px] text-gray-500 font-black uppercase tracking-widest">Total Balance</p>
            </div>
            <div className="flex items-center gap-2">
                <h3 className="text-2xl font-black tabular-nums tracking-tighter">
                    {showBalance ? "GHS 0.30" : "GHS ****"}
                </h3>
                <button 
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-1 text-gray-500 hover:text-white transition-colors"
                >
                  {showBalance ? <IoEyeOutline size={20} /> : <IoEyeOffOutline size={20} />}
                </button>
            </div>
          </div>

          {/* ACTION BUTTONS: Compact */}
          <div className="flex gap-2 mb-6">
            <button className="flex-1 bg-[#34A853] py-3.5 flex items-center justify-center gap-2 active:brightness-90 transition-all">
                <span className="text-lg">📋</span>
                <span className="text-[13px] text-white font-black uppercase">Deposit</span>
            </button>
            <button className="flex-1 border border-gray-700 py-3.5 flex items-center justify-center gap-2 active:bg-white/5 transition-all">
                <span className="text-lg">💰</span>
                <span className="text-[13px] font-black uppercase">Withdraw</span>
            </button>
          </div>

          {/* LOYALTY BANNER: Slimmer */}
          <div className="relative h-12 bg-gradient-to-r from-[#2B2B2B] to-[#1c1c1c] flex items-center justify-between px-4 border border-gray-800 cursor-pointer group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#34A853]" />
              <span className="text-md font-black italic tracking-tighter uppercase">Sporty Loyalty</span>
              <div className="flex items-center gap-2">
                  <span className="text-[#34A853] font-black text-[10px] uppercase">Earn Rewards</span>
                  <IoChevronForward className="text-[#34A853]" />
              </div>
          </div>
        </div>
      </section>

      {/* STATS GRID: Dark theme to blend with top */}
      <section className="grid grid-cols-3 divide-x divide-gray-800 border-y border-gray-800 py-4 bg-[#111111]">
        {[
          { icon: <IoReceiptOutline />, label: <>Sports Bet<br/>History</> },
          { icon: <IoRepeatOutline />, label: <>Transaction<br/>Records</> },
          { icon: <IoGiftOutline />, label: <>Gifts (0)<br/>Wheel (0)</> }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1.5 active:bg-white/5 transition-colors cursor-pointer">
            <div className="text-2xl text-gray-400">{item.icon}</div>
            <span className="text-[8px] text-center font-black text-gray-500 uppercase leading-tight tracking-wider">
              {item.label}
            </span>
          </div>
        ))}
      </section>

      {/* --- LOWER SECTION: PURE WHITE BACKGROUND --- */}
      <main className="flex-grow bg-white">
        <section className="divide-y divide-gray-100">
          {[
            { icon: <IoFlameOutline className="text-orange-500" />, label: 'Daily Streak', value: '20' },
            { icon: <IoPeopleOutline className="text-blue-500" />, label: 'My SportySocial', value: 'Create' },
            { icon: <IoChatbubbleEllipsesOutline className="text-green-500" />, label: 'Customer Service', value: 'Online 24/7' },
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-between px-5 py-4.5 active:bg-gray-50 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-[14px] font-black text-black uppercase tracking-tight">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-black tracking-tighter ${idx === 2 ? 'text-green-600' : 'text-gray-400'}`}>
                    {item.value}
                  </span>
                  <IoChevronForward className="text-gray-300 text-lg" />
              </div>
            </div>
          ))}
        </section>
      </main>

      <GlobalFooter />

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@700;900&display=swap');
        body { 
          background-color: #111111; 
          margin: 0; padding: 0; 
          -webkit-tap-highlight-color: transparent;
        }
        * { border-radius: 0 !important; } 
        img[alt="Profile Picture"] { border-radius: 9999px !important; }
        .py-4\.5 { padding-top: 1.125rem; padding-bottom: 1.125rem; }
      `}</style>
    </div>
  );
};

export default ProfilePage;