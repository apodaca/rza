"use client";

import { motion } from "framer-motion";

interface FractionBarProps {
  numerator: number;
  denominator: number;
  color?: string;
  unitWidth?: number; 
  className?: string;
}

export function FractionBar({ 
  numerator, 
  denominator, 
  color = "bg-indigo-500",
  unitWidth = 256,
  className = ""
}: FractionBarProps) {
  const wholes = Math.max(1, Math.ceil(numerator / denominator));

  return (
    <div className={`flex gap-4 ${className}`}>
      {Array.from({ length: wholes }).map((_, wholeIndex) => {
        const slotsInThisWhole = denominator;
        
        return (
          <div 
            key={wholeIndex}
            className="flex h-16 border-2 border-zinc-700 bg-zinc-800/40 rounded-lg overflow-hidden relative shadow-inner shrink-0"
            style={{ width: unitWidth }}
          >
            {/* Render slots */}
            {Array.from({ length: slotsInThisWhole }).map((_, slotIndex) => {
              const pieceIndex = wholeIndex * denominator + slotIndex;
              const isFilled = pieceIndex < numerator;
              return (
                <div 
                  key={slotIndex} 
                  className="relative flex-1 border-r border-zinc-900/50 last:border-r-0"
                >
                  {isFilled && (
                    <motion.div
                      layoutId={`fraction-piece-${color}-${pieceIndex}`}
                      className={`absolute inset-0 border-r border-black/10 last:border-r-0 ${color} shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)]`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
