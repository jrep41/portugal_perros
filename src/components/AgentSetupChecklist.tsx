/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SETUP_CHECKLIST } from '../data';
import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function AgentSetupChecklist() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / SETUP_CHECKLIST.length) * 100);

  return (
    <div className="bg-white rounded-none border border-[#1A1A1A]/10 p-6 h-full flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-serif italic text-xl text-[#1A1A1A]">
              Puesta en Marcha
            </h2>
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#7B7B7B]">
              Lista esencial para usar agentes IA
            </p>
          </div>
          <span className="text-[9px] font-mono font-bold tracking-wider bg-[#1A1A1A] text-white px-2 py-0.5 rounded-none">
            STACK 2026
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-5 bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-4">
          <div className="flex items-center justify-between text-[9px] font-bold text-[#7B7B7B] tracking-[0.15em] font-sans mb-1.5">
            <span>ENTORNO PREPARADO:</span>
            <span className="font-bold text-[#1A1A1A] font-mono">
              {completedCount}/{SETUP_CHECKLIST.length} ({progressPercent}%)
            </span>
          </div>
          <div
            className="w-full bg-[#E2E0D8] h-[3px]"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progreso de configuración del entorno IA"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="bg-[#1A1A1A] h-full"
            />
          </div>
        </div>

        {/* Interactive native checkboxes styled editorially */}
        <div className="space-y-2 mb-6 max-h-[305px] overflow-y-auto pr-1">
          {SETUP_CHECKLIST.map((item) => {
            const isChecked = !!checkedItems[item.id];
            const inputId = `setup-check-${item.id}`;
            return (
              <label
                key={item.id}
                htmlFor={inputId}
                className={`p-3 rounded-none border cursor-pointer select-none transition-all flex items-start gap-3 ${
                  isChecked
                    ? 'bg-[#FAF9F6] border-[#1A1A1A]/10 text-[#7B7B7B]'
                    : 'bg-white hover:bg-[#FAF9F6] border-[#1A1A1A]/15'
                }`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="sr-only peer"
                />
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded-none border flex items-center justify-center shrink-0 mt-0.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-[#1A1A1A] peer-focus-visible:outline-offset-2 ${
                    isChecked
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                      : 'border-[#1A1A1A]/35 bg-white'
                  }`}
                >
                  {isChecked && (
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
                </span>

                <span className="text-left block">
                  <span
                    className={`text-xs font-sans font-bold leading-snug block ${
                      isChecked
                        ? 'line-through decoration-[#1A1A1A]/30 text-[#7B7B7B]'
                        : 'text-[#1A1A1A]'
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="text-[10px] text-[#7B7B7B] font-sans leading-relaxed mt-0.5 block">
                    {item.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Security best practice highlight */}
      <div className="bg-[#FAF9F6] rounded-none border border-[#1A1A1A]/10 p-4">
        <div className="flex items-center gap-2 mb-1.5 text-[#1A1A1A]">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#1A1A1A]" aria-hidden="true" />
          <h3 className="font-sans font-bold text-[9px] uppercase tracking-[0.15em]">
            La Regla del Sandbox y Ramas Git
          </h3>
        </div>
        <p className="text-[11px] text-[#1A1A1A]/85 font-sans leading-relaxed">
          Antes de delegar ediciones a <strong>Claude Code</strong>, <strong>Codex</strong> o <strong>Antigravity</strong>, trabaja siempre en una rama Git limpia y nunca expongas claves de producción ni archivos <code>.env</code> al contexto del agente.
        </p>
      </div>
    </div>
  );
}
