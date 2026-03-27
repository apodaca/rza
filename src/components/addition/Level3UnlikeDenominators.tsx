"use client";

import { FractionBar } from "@/components/ui/FractionBar";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight, RotateCcw } from "lucide-react";

interface Props {
  multiplier1: number;
  setMultiplier1: (v: number) => void;
  multiplier2: number;
  setMultiplier2: (v: number) => void;
  merged: boolean;
  setMerged: (v: boolean) => void;
}

export function Level3UnlikeDenominators({
  multiplier1, setMultiplier1,
  multiplier2, setMultiplier2,
  merged, setMerged
}: Props) {
  const num1 = 1 * multiplier1;
  const den1 = 2 * multiplier1;
  
  const num2 = 1 * multiplier2;
  const den2 = 3 * multiplier2;

  const canMerge = den1 === den2; // e.g. 6 === 6

  // Mathematical logic
  const resultNum = canMerge ? num1 + num2 : 0;
  const resultDen = canMerge ? den1 : 1;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row gap-8 items-center justify-center bg-zinc-950 p-8 rounded-xl border border-zinc-800 min-h-[300px]">
        
        <div className="flex-1 flex w-full flex-col items-center gap-6">
          <AnimatePresence mode="popLayout">
            {!merged ? (
              <div className="flex flex-col md:flex-row items-center gap-8 w-full justify-center">
                <motion.div key="part1" layout className="flex flex-col items-center gap-4 w-full max-w-[200px]">
                  <FractionBar numerator={num1} denominator={den1} color="bg-rose-500" unitWidth={200} />
                  
                  <div className="w-full mt-4 flex flex-col items-center gap-2">
                    <label className="text-xs text-zinc-400 font-medium tracking-wider uppercase">Slice 1/2</label>
                    <input 
                      type="range" 
                      min={1} 
                      max={4} 
                      value={multiplier1} 
                      onChange={(e) => setMultiplier1(Number(e.target.value))}
                      className="w-full accent-rose-500"
                    />
                    <div className="flex justify-between w-full text-[10px] text-zinc-500 font-mono">
                      <span>1x</span>
                      <span>2x</span>
                      <span>3x</span>
                      <span>4x</span>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div key="plus" layout className="text-3xl text-zinc-500 font-light flex items-center justify-center md:h-24">
                  <Plus />
                </motion.div>

                <motion.div key="part2" layout className="flex flex-col items-center gap-4 w-full max-w-[200px]">
                  <FractionBar numerator={num2} denominator={den2} color="bg-indigo-500" unitWidth={200} />
                  
                  <div className="w-full mt-4 flex flex-col items-center gap-2">
                    <label className="text-xs text-zinc-400 font-medium tracking-wider uppercase">Slice 1/3</label>
                    <input 
                      type="range" 
                      min={1} 
                      max={3} 
                      value={multiplier2} 
                      onChange={(e) => setMultiplier2(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                    <div className="flex justify-between w-full text-[10px] text-zinc-500 font-mono">
                      <span>1x</span>
                      <span>2x</span>
                      <span>3x</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : (
              <motion.div key="result" layout className="flex flex-col items-center justify-center gap-4 w-full">
                <div className="flex flex-wrap justify-center gap-4">
                   <FractionBar numerator={resultNum} denominator={resultDen} color="bg-purple-500" unitWidth={300} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={() => setMerged(!merged)}
          disabled={!canMerge && !merged}
          className={`flex items-center gap-2 px-8 py-3 font-semibold rounded-full transition-all shadow-lg ${
            canMerge || merged
              ? "bg-purple-500 text-white hover:bg-purple-400 hover:scale-105 active:scale-95 cursor-pointer" 
              : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
          }`}
        >
          {merged ? <RotateCcw size={18} /> : <span>Merge Pieces</span>}
          {merged ? "Reset" : <ArrowRight size={18} />}
        </button>
        
        {!canMerge && !merged && (
          <p className="text-rose-400/80 text-sm h-5">Pieces must be the exactly same size to merge! (Use sliders)</p>
        )}
        {canMerge && !merged && (
          <p className="text-emerald-400/80 text-sm h-5">Great! The pieces match. You can merge them now.</p>
        )}
        {merged && (
          <p className="text-purple-400/80 text-sm h-5">Combined successfully!</p>
        )}
      </div>
    </div>
  );
}
