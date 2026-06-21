/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PACKING_CHECKLIST } from '../data';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function PetChecklist() {
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>({});

  const togglePacked = (id: string) => {
    setPackedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const progressPercent = Math.round(
    (Object.values(packedItems).filter(Boolean).length / PACKING_CHECKLIST.length) * 100
  );

  return (
    <div className="bg-white rounded-none border border-[#1A1A1A]/10 p-6 h-full flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-serif italic text-xl text-[#1A1A1A]">
              Maleta & Preparativos
            </h3>
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#7B7B7B]">
              Lista esencial de supervivencia costera
            </p>
          </div>
          <span className="text-[9px] font-mono font-bold tracking-wider bg-[#1A1A1A] text-white px-2 py-0.5 rounded-none">
            VERANO 🐾
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-5 bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-4">
          <div className="flex items-center justify-between text-[9px] font-bold text-[#7B7B7B] tracking-[0.15em] font-sans mb-1.5">
            <span>PREPARATIVOS COSTEROS:</span>
            <span className="font-bold text-[#1A1A1A] font-mono">{progressPercent}%</span>
          </div>
          <div className="w-full bg-[#E2E0D8] h-[2px]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="bg-[#1A1A1A] h-full"
            />
          </div>
        </div>

        {/* Packing items interactive checklist */}
        <div className="space-y-2 mb-6 max-h-[300px] overflow-y-auto pr-1">
          {PACKING_CHECKLIST.map((item) => {
            const isPacked = !!packedItems[item.id];
            return (
              <div
                key={item.id}
                onClick={() => togglePacked(item.id)}
                className={`p-3 rounded-none border cursor-pointer select-none transition-all flex items-start gap-3 ${
                  isPacked
                    ? 'bg-[#FAF9F6] border-[#1A1A1A]/10 text-[#7B7B7B]'
                    : 'bg-white hover:bg-[#FAF9F6] border-[#1A1A1A]/15'
                }`}
              >
                {/* Checkbox square to keep with the rigid editorial geometric look */}
                <div
                  className={`w-4 h-4 rounded-none border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isPacked
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                      : 'border-[#1A1A1A]/35 bg-white'
                  }`}
                >
                  {isPacked && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                      className="w-2.5 h-2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  )}
                </div>

                <div className="text-left">
                  <h4
                    className={`text-xs font-sans font-bold leading-snug ${
                      isPacked ? 'line-through decoration-[#1A1A1A]/30 text-[#7B7B7B]' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-[#7B7B7B] font-sans leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety highlight */}
      <div className="bg-[#FAF9F6] rounded-none border border-[#1A1A1A]/10 p-4">
        <div className="flex items-center gap-2 mb-2 text-[#1A1A1A]">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#1A1A1A]" />
          <h4 className="font-sans font-bold text-[9px] uppercase tracking-[0.15em]">
            La Regla de los 5 Segundos ⏰
          </h4>
        </div>
        <p className="text-[11px] text-[#1A1A1A]/85 font-sans leading-relaxed">
          Coloca el reverso de tu mano sobre el asfalto o la arena seca. Si no soportas el calor durante <strong>5 segundos</strong>, es demasiado caliente para las almohadillas sensibles de tu peludo. ¡Prefiere caminar sobre pasarelas o arena mojada!
        </p>
      </div>
    </div>
  );
}
