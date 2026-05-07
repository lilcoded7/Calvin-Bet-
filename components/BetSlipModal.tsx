"use client";
import React from 'react';
import { motion } from 'framer-motion';

interface BetSlipModalProps {
  onClose: () => void;
}

const BetSlipModal = ({ onClose }: BetSlipModalProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 z-[200] flex flex-col justify-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-[#f0f0f0] rounded-t-2xl h-[85vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1c1c1c] p-4 text-white">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-gray-600 flex items-center justify-center text-sm font-bold">0</span>
              <div className="bg-[#333] rounded-full flex p-0.5 px-2 items-center gap-2">
                <span className="bg-[#34A853] text-[10px] font-bold px-2 py-0.5 rounded-full">REAL</span>
                <span className="text-gray-400 text-[10px] font-bold">SIM</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#F1E869] font-black text-lg">GHS 0.30</span>
              <button onClick={onClose} className="text-gray-500 text-2xl ml-2 leading-none">×</button>
            </div>
          </div>
          <div className="flex justify-between text-[11px] font-bold text-gray-400 border-t border-gray-800 pt-3">
            <span className="flex items-center gap-1 italic">🎫 Code Hub</span>
            <span className="flex items-center gap-1 italic">📌 My Pins</span>
            <span className="flex items-center gap-1 italic">🕒 Recent Codes</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#f0f0f0]">
          <div className="p-4 pb-0"> 
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-black text-[13px] text-gray-800 uppercase tracking-tight">Recommended Football Codes</h3>
              <span className="text-gray-400 text-xs">▲</span>
            </div>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
              <div className="bg-[#f9f9f9] px-3 py-2 flex justify-between items-center border-b border-gray-100">
                <span className="font-black text-xs text-gray-700">BWQD6T</span>
                <span className="text-[10px] text-gray-400">Odds: <strong className="text-gray-800">2,638.11</strong></span>
              </div>
              <div className="p-3 space-y-3">
                {[
                  { team: "Aston Villa vs Nottingham...", odds: "1.80" },
                  { team: "Crystal Palace vs Nottingham...", odds: "1.61" },
                  { team: "Strasbourg vs Nottingham...", odds: "1.97" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 border-b border-gray-50 pb-2 last:border-0">
                    <div className="w-4 h-4 mt-0.5 bg-red-100 rounded-full flex items-center justify-center text-[10px] text-red-600 font-bold">!</div>
                    <div className="flex-1">
                      <div className="text-[11px] font-black">Home @{item.odds} <span className="text-gray-400 font-normal ml-1">| 1X2</span></div>
                      <div className="text-[10px] text-gray-500">{item.team}</div>
                    </div>
                    <div className="text-[9px] text-gray-400 whitespace-nowrap">07/05 Thu 19:00</div>
                  </div>
                ))}
              </div>
              <div className="flex border-t border-gray-100">
                <button className="flex-1 py-3 text-[#34A853] text-xs font-black hover:bg-gray-50 transition-colors uppercase">Share</button>
                <button className="flex-[1.5] py-3 bg-[#34A853] text-white text-xs font-black active:bg-[#2d8f47] uppercase">Add to Betslip</button>
              </div>
            </div>
          </div>
          <div className="px-4 py-3">
            <p className="text-[13px] font-black text-gray-800 mb-2 flex items-center gap-1 uppercase tracking-tight">
              Please insert booking code <span className="w-3.5 h-3.5 border border-gray-400 rounded-full flex items-center justify-center text-[10px]">i</span>
            </p>
            <div className="flex gap-2">
              <input type="text" placeholder="Booking Code" className="flex-1 bg-white border border-gray-200 rounded px-4 py-3.5 outline-none text-sm font-bold shadow-inner" />
              <button className="bg-[#E0E0E0] text-[#A0A0A0] px-8 rounded font-black text-xs uppercase">Load</button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BetSlipModal;