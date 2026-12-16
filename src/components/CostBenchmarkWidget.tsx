/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LabCostProfile, LabId } from '../types';
import { LABS } from '../data';
import { Cpu, Layers, Zap, ShieldAlert, Sparkles } from 'lucide-react';

interface CostBenchmarkWidgetProps {
  profiles: LabCostProfile[];
}

type WorkloadType = 'agent' | 'volume';

export default function CostBenchmarkWidget({ profiles }: CostBenchmarkWidgetProps) {
  const [currency, setCurrency] = useState<'USD' | 'EUR'>('USD');
  const [selectedLab, setSelectedLab] = useState<LabId>('anthropic');
  const [workload, setWorkload] = useState<WorkloadType>('agent');

  const rate = currency === 'EUR' ? 0.92 : 1;
  const symbol = currency === 'EUR' ? '€' : '$';

  const activeProfile = profiles.find((p) => p.lab === selectedLab) ?? profiles[0];
  const labMeta = LABS[activeProfile.lab];

  const inputPrice =
    workload === 'agent' ? activeProfile.flagshipInputUsd : activeProfile.efficientInputUsd;
  const outputPrice =
    workload === 'agent' ? activeProfile.flagshipOutputUsd : activeProfile.efficientOutputUsd;
  const modelLabel =
    workload === 'agent' ? activeProfile.flagshipModel : activeProfile.efficientModel;

  const formatPrice = (usd: number) => {
    const val = usd * rate;
    return val < 1 ? val.toFixed(2) : val.toFixed(2).replace(/\.00$/, '');
  };

  // Estimate for a typical 10-turn agent task (500K input tokens with 60% cache + 50K output tokens)
  const estimatedSessionCost = () => {
    const rawIn = 0.2 * inputPrice;
    const cachedIn = 0.3 * inputPrice * 0.08;
    const out = 0.05 * outputPrice;
    return ((rawIn + cachedIn + out) * rate).toFixed(2);
  };

  return (
    <div className="bg-[var(--bg-surface)] rounded-none border border-[var(--border-subtle)] p-6 flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-primary)] border border-[var(--accent-primary)]/20">
              <Cpu className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-serif italic text-xl text-[var(--fg-primary)]">
                Pulso API y Costes
              </h2>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[var(--fg-secondary)]">
                Tarifas por 1M tokens • 2026
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCurrency((prev) => (prev === 'USD' ? 'EUR' : 'USD'))}
            aria-label={`Cambiar divisa, actual ${currency}`}
            className="text-[10px] uppercase font-mono tracking-wider bg-[var(--bg-subtle)] border border-[var(--border-strong)] hover:bg-[var(--bg-hover)] transition-colors px-2.5 py-1.5 rounded-none text-[var(--fg-primary)] font-bold cursor-pointer"
          >
            {currency}
          </button>
        </div>

        {/* Lab selector strip */}
        <div
          className="grid grid-cols-4 gap-1 mb-5 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-1"
          role="group"
          aria-label="Seleccionar laboratorio para consultar costes"
        >
          {profiles.map((p) => {
            const isSelected = p.lab === selectedLab;
            return (
              <button
                key={p.lab}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedLab(p.lab)}
                className={`text-[9px] font-mono uppercase tracking-wider py-2 px-1 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold'
                    : 'bg-transparent text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {LABS[p.lab].shortName}
              </button>
            );
          })}
        </div>

        {/* Active model & price cards */}
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--fg-primary)] flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 inline-block"
              style={{ backgroundColor: labMeta.color }}
              aria-hidden="true"
            />
            {modelLabel}
          </span>
          <span className="text-[9px] font-mono text-[var(--fg-secondary)] uppercase font-semibold">
            {activeProfile.contextMax}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          {/* Input Price */}
          <div className="bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-none p-4 flex flex-col justify-between">
            <span className="text-[9px] uppercase font-bold text-[var(--fg-secondary)] tracking-[0.15em] mb-1 block">
              Entrada / 1M
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-serif font-medium text-[var(--fg-primary)]">
                {symbol}
                {formatPrice(inputPrice)}
              </span>
            </div>
            <p className="text-[10px] font-sans text-[var(--fg-secondary)] mt-1">
              Tokens de prompt y contexto.
            </p>
          </div>

          {/* Output Price */}
          <div className="bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-none p-4 flex flex-col justify-between">
            <span className="text-[9px] uppercase font-bold text-[var(--fg-secondary)] tracking-[0.15em] mb-1 block">
              Salida / 1M
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-serif font-medium text-[var(--fg-primary)]">
                {symbol}
                {formatPrice(outputPrice)}
              </span>
            </div>
            <p className="text-[10px] font-sans text-[var(--fg-secondary)] mt-1">
              Incluye tokens de razonamiento.
            </p>
          </div>
        </div>

        {/* Technical parameters */}
        <div className="space-y-2.5 mb-5 bg-[var(--bg-subtle)]/70 rounded-none border border-[var(--border-subtle)] p-3.5">
          <div className="flex items-center justify-between text-xs font-sans text-[var(--fg-primary)] gap-2">
            <span className="flex items-center gap-1.5 text-[var(--fg-secondary)]">
              <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              Ventana Máxima:
            </span>
            <span className="font-mono text-[11px] font-bold text-[var(--fg-primary)]">
              {activeProfile.contextMax}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs font-sans text-[var(--fg-primary)] border-t border-[var(--border-subtle)] pt-2.5 gap-2">
            <span className="flex items-center gap-1.5 text-[var(--fg-secondary)]">
              <Zap className="w-3.5 h-3.5 text-[var(--accent-success)]" aria-hidden="true" />
              Ahorro Caché:
            </span>
            <span className="font-mono text-[10px] font-bold text-[var(--fg-primary)] text-right">
              {activeProfile.cacheDiscount}
            </span>
          </div>
        </div>

        {/* Dynamic workload calculator */}
        <div className="bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-none p-4 mb-5">
          <div className="flex items-center justify-between mb-3 gap-2">
            <p className="text-[9px] font-bold text-[var(--fg-secondary)] uppercase tracking-[0.15em] font-sans">
              Perfil de Carga
            </p>
            <div className="flex gap-1" role="group" aria-label="Elegir perfil de carga">
              <button
                type="button"
                aria-pressed={workload === 'agent'}
                onClick={() => setWorkload('agent')}
                className={`text-[9px] font-mono uppercase tracking-wider py-1 px-2 rounded-none border cursor-pointer ${
                  workload === 'agent'
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold'
                    : 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                }`}
              >
                Flagship
              </button>
              <button
                type="button"
                aria-pressed={workload === 'volume'}
                onClick={() => setWorkload('volume')}
                className={`text-[9px] font-mono uppercase tracking-wider py-1 px-2 rounded-none border cursor-pointer ${
                  workload === 'volume'
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold'
                    : 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                }`}
              >
                Eficiente
              </button>
            </div>
          </div>

          <div className="p-3 rounded-none border bg-[var(--bg-surface)] border-[var(--border-subtle)] text-xs leading-relaxed">
            <div className="flex items-center justify-between font-bold font-serif text-[var(--fg-primary)] gap-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                Sesión Agéntica (500K in / 50K out)
              </span>
              <span className="font-mono text-xs text-[var(--accent-primary)] font-bold shrink-0">
                ~{symbol}
                {estimatedSessionCost()}
              </span>
            </div>
            <p className="mt-1.5 font-sans text-[11px] text-[var(--fg-secondary)]">
              {activeProfile.bestFor}
            </p>
          </div>
        </div>
      </div>

      {/* Cost optimization tip */}
      <div className="bg-[var(--accent-soft)] rounded-none border border-[var(--accent-primary)]/20 p-4">
        <div className="flex items-center gap-2 mb-1.5 text-[var(--accent-soft-fg)]">
          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          <h3 className="font-sans font-bold text-[9px] uppercase tracking-[0.15em]">
            Consejo de Optimización
          </h3>
        </div>
        <p className="text-[11px] text-[var(--fg-primary)]/90 font-sans leading-relaxed">
          Activa <strong>Prompt Caching</strong> y APIs <strong>Batch / Off-Peak</strong> (ahorro del 40% al 95%). Para cero coste por token, ejecuta <strong>DeepSeek-R1</strong>, <strong>Gemma 3</strong> o <strong>GPT-OSS</strong> localmente con Ollama.
        </p>
      </div>
    </div>
  );
}
