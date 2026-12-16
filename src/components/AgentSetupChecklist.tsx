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
    <div className="bg-[var(--bg-surface)] rounded-none border border-[var(--border-subtle)] p-6 h-full flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-serif italic text-xl text-[var(--fg-primary)]">
              Puesta en Marcha
            </h2>
            <p className="text-[10px] uppercase tracking-[0.1em] text-[var(--fg-secondary)]">
              Lista esencial para usar agentes IA
            </p>
          </div>
          <span className="text-[9px] font-mono font-bold tracking-wider bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] px-2.5 py-1 rounded-none">
            STACK 2026
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-5 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-none p-4">
          <div className="flex items-center justify-between text-[9px] font-bold text-[var(--fg-secondary)] tracking-[0.15em] font-sans mb-2">
            <span>ENTORNO PREPARADO:</span>
            <span className="font-bold text-[var(--accent-primary)] font-mono">
              {completedCount}/{SETUP_CHECKLIST.length} ({progressPercent}%)
            </span>
          </div>
          <div
            className="w-full bg-[var(--border-subtle)] h-1.5"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progreso de configuración del entorno IA"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="bg-[var(--accent-primary)] h-full"
            />
          </div>
        </div>

        {/* Interactive native checkboxes */}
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
                    ? 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--fg-secondary)]'
                    : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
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
                  className={`w-4 h-4 rounded-none border flex items-center justify-center shrink-0 mt-0.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--accent-primary)] peer-focus-visible:outline-offset-2 ${
                    isChecked
                      ? 'bg-[var(--accent-success)] border-[var(--accent-success)] text-white'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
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
                        ? 'line-through decoration-[var(--fg-secondary)]/50 text-[var(--fg-secondary)]'
                        : 'text-[var(--fg-primary)]'
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="text-[10px] text-[var(--fg-secondary)] font-sans leading-relaxed mt-0.5 block">
                    {item.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Security best practice highlight */}
      <div className="bg-[var(--accent-success-soft)] rounded-none border border-[var(--accent-success-border)] p-4">
        <div className="flex items-center gap-2 mb-1.5 text-[var(--accent-success)]">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <h3 className="font-sans font-bold text-[9px] uppercase tracking-[0.15em]">
            La Regla del Sandbox y Ramas Git
          </h3>
        </div>
        <p className="text-[11px] text-[var(--fg-primary)]/90 font-sans leading-relaxed">
          Antes de delegar ediciones a <strong>Claude Code</strong>, <strong>Codex</strong> o <strong>Antigravity</strong>, trabaja siempre en una rama Git limpia y nunca expongas claves de producción ni archivos <code>.env</code> al contexto del agente.
        </p>
      </div>
    </div>
  );
}
