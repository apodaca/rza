"use client";

import { useState } from "react";
import { Level1WholeNumbers } from "@/components/addition/Level1WholeNumbers";
import { Level2LikeDenominators } from "@/components/addition/Level2LikeDenominators";
import { Level3UnlikeDenominators } from "@/components/addition/Level3UnlikeDenominators";
import { Level4Generalization } from "@/components/addition/Level4Generalization";

export default function AdditionPage() {
  const [multiplier1, setMultiplier1] = useState(1);
  const [multiplier2, setMultiplier2] = useState(1);
  const [merged, setMerged] = useState(false);

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold mb-3 tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">Addition</h1>
        <p className="text-zinc-400 text-lg">
          Learn how addition works by combining amounts. We will explore whole numbers and fractions.
        </p>
      </header>
      
      <div className="space-y-16 pb-20">
        {/* Level 1: Whole Numbers as Fractions */}
        <section className="bg-zinc-900/40 border border-zinc-800/80 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
          <header className="mb-8">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 text-base shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]">Level 1</span>
              Whole Numbers
            </h2>
            <p className="text-zinc-400">Combine solid blocks to add whole numbers together.</p>
          </header>
          <Level1WholeNumbers />
        </section>

        {/* Level 2: Like Denominators */}
        <section className="bg-zinc-900/40 border border-zinc-800/80 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
          <header className="mb-8">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 text-base shadow-[inset_0_0_0_1px_rgba(245,158,11,0.3)]">Level 2</span>
              Like Denominators
            </h2>
            <p className="text-zinc-400">When the pieces are exactly the same size, we can easily combine them by counting.</p>
          </header>
          <Level2LikeDenominators />
        </section>

        {/* Level 3 & 4: Unlike Denominators and Generalization */}
        <section className="bg-zinc-900/40 border border-purple-500/20 rounded-3xl p-8 shadow-[0_0_40px_-15px_rgba(168,85,247,0.2)] backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          
          <header className="mb-8 relative z-10">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 text-base shadow-[inset_0_0_0_1px_rgba(168,85,247,0.3)]">Level 3</span>
              Unlike Denominators
            </h2>
            <p className="text-zinc-400">What happens when the pieces are not the same size? Slice them until they match before merging.</p>
          </header>

          <div className="relative z-10 space-y-8">
            <Level3UnlikeDenominators 
              multiplier1={multiplier1}
              setMultiplier1={setMultiplier1}
              multiplier2={multiplier2}
              setMultiplier2={setMultiplier2}
              merged={merged}
              setMerged={setMerged}
            />

            <div className="pt-8 border-t border-zinc-800/80">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 text-base shadow-[inset_0_0_0_1px_rgba(236,72,153,0.3)]">Level 4</span>
                Generalization
              </h3>
              <p className="text-zinc-400 mb-6">Watch how the math equation changes dynamically as you slice the visual models above.</p>
              
              <Level4Generalization 
                multiplier1={multiplier1}
                multiplier2={multiplier2}
                merged={merged}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
