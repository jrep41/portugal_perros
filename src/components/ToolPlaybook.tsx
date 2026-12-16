/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AIEntity, LabId, PlaybookGuide } from '../types';
import { LABS } from '../data';
import {
  Terminal,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Compass,
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ToolPlaybookProps {
  playbooks: PlaybookGuide[];
  entities: AIEntity[];
  activePlaybookId: string;
  onChangePlaybook: (id: string) => void;
  onSelectEntityOnMap: (id: string | null) => void;
  onAnnounce: (msg: string) => void;
}

export default function ToolPlaybook({
  playbooks,
  entities,
  activePlaybookId,
  onChangePlaybook,
  onSelectEntityOnMap,
  onAnnounce,
}: ToolPlaybookProps) {
  const [labFilter, setLabFilter] = useState<LabId | 'all'>('all');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const visiblePlaybooks =
    labFilter === 'all' ? playbooks : playbooks.filter((p) => p.lab === labFilter);

  const currentGuide =
    playbooks.find((p) => p.id === activePlaybookId) ?? visiblePlaybooks[0] ?? playbooks[0];

  const linkedEntity = entities.find((e) => e.id === currentGuide.linkedEntityId) ?? null;
  const activeLab = LABS[currentGuide.lab];

  const toggleStep = (guideId: string, stepIdx: number) => {
    const key = `${guideId}-${stepIdx}`;
    setCompletedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCopy = async (code: string, key: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedKey(key);
      onAnnounce('Comando copiado al portapapeles.');
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      onAnnounce('No se pudo copiar el comando.');
    }
  };

  const getTagLabel = (tag: PlaybookGuide['tag']) => {
    switch (tag) {
      case 'cli':
        return 'Agente CLI';
      case 'sdk':
        return 'SDK / Infra';
      case 'local':
        return 'Pesos Abiertos / Local';
      case 'protocol':
        return 'Protocolo Abierto';
      case 'cloud_agent':
        return 'Plataforma Agéntica';
    }
  };

  const handleFilterLab = (lab: LabId | 'all') => {
    setLabFilter(lab);
    if (lab !== 'all') {
      const firstOfLab = playbooks.find((p) => p.lab === lab);
      if (firstOfLab) {
        onChangePlaybook(firstOfLab.id);
      }
    }
  };

  return (
    <div className="bg-[var(--bg-surface)] rounded-none border border-[var(--border-subtle)] p-6 md:p-8 shadow-xs">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-[var(--border-subtle)] pb-6 mb-6">
        <div>
          <h2 className="font-serif italic text-3xl text-[var(--fg-primary)] flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
            Manual Práctico de Herramientas Públicas
          </h2>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--fg-secondary)] font-sans mt-0.5">
            Instrucciones paso a paso y comandos listos para usar todas las herramientas abiertas de los 4 laboratorios
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Lab Quick Filter */}
          <div
            className="flex flex-wrap gap-1 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-1"
            role="group"
            aria-label="Filtrar guías por laboratorio"
          >
            <button
              type="button"
              aria-pressed={labFilter === 'all'}
              onClick={() => handleFilterLab('all')}
              className={`px-2.5 py-1.5 text-[9px] font-mono uppercase tracking-wider cursor-pointer transition-colors ${
                labFilter === 'all'
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold'
                  : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
              }`}
            >
              Todas ({playbooks.length})
            </button>
            {(Object.keys(LABS) as LabId[]).map((labId) => (
              <button
                key={labId}
                type="button"
                aria-pressed={labFilter === labId}
                onClick={() => handleFilterLab(labId)}
                className={`px-2.5 py-1.5 text-[9px] font-mono uppercase tracking-wider cursor-pointer transition-colors ${
                  labFilter === labId
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold'
                    : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {LABS[labId].shortName}
              </button>
            ))}
          </div>

          {/* Dynamic progress badge */}
          <div className="bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 rounded-none px-4 py-2 flex items-center gap-2 text-xs">
            <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="font-sans text-[11px] text-[var(--fg-primary)]">
              Pasos completados:{' '}
              <strong className="text-[var(--accent-primary)] font-mono font-bold">
                {Object.values(completedSteps).filter(Boolean).length}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Numbered Playbook Selector */}
      <div
        className="flex gap-2 overflow-x-auto pb-4 select-none border-b border-[var(--border-subtle)] mb-8"
        role="tablist"
        aria-label="Seleccionar guía de herramienta pública"
      >
        {visiblePlaybooks.map((guide) => {
          const isActive = guide.id === currentGuide.id;
          const isDone = guide.steps.every((_, idx) => completedSteps[`${guide.id}-${idx}`]);
          const labColor = LABS[guide.lab].color;

          return (
            <button
              key={guide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangePlaybook(guide.id)}
              className={`pt-3 pb-2.5 px-3.5 rounded-none flex flex-col items-start justify-between min-w-[152px] shrink-0 border transition-all duration-200 relative cursor-pointer text-left ${
                isActive
                  ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold shadow-xs'
                  : 'bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border-[var(--border-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
              }`}
            >
              <div className="w-full flex items-center justify-between gap-2 mb-1">
                <span className="text-[9px] uppercase tracking-[0.15em] font-mono font-bold">
                  Guía {String(guide.index).padStart(2, '0')}
                </span>
                <span
                  className="w-2.5 h-2.5 inline-block shrink-0 ring-1 ring-white/30"
                  style={{ backgroundColor: isActive ? '#FFFFFF' : labColor }}
                  aria-hidden="true"
                />
              </div>
              <span
                className={`text-xs font-serif leading-snug line-clamp-1 ${
                  isActive ? 'text-white' : 'text-[var(--fg-primary)]'
                }`}
              >
                {guide.toolName}
              </span>
              <span
                className={`text-[9px] font-mono uppercase mt-1 ${
                  isActive ? 'text-white/80' : 'text-[var(--fg-secondary)]'
                }`}
              >
                {LABS[guide.lab].shortName}
              </span>
              {isDone && (
                <span
                  aria-label="Completada"
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Playbook Display Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step-by-Step Guide (Col: 7) */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGuide.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-[0.1em] py-0.5 px-2.5 rounded-none text-white"
                  style={{ backgroundColor: activeLab.color }}
                >
                  {activeLab.name}
                </span>
                <span className="text-[9px] font-mono tracking-wide uppercase bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 text-[var(--accent-soft-fg)] px-2.5 py-0.5 rounded-none font-bold">
                  {getTagLabel(currentGuide.tag)}
                </span>
                <span className="text-[9px] font-mono tracking-wide uppercase bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--fg-secondary)] px-2 py-0.5 rounded-none">
                  {currentGuide.license}
                </span>
              </div>

              {/* Title & Focus */}
              <h3 className="font-serif italic text-3xl text-[var(--fg-primary)] leading-tight mb-2">
                {currentGuide.toolName}: {currentGuide.title}
              </h3>
              <p className="text-[10px] uppercase tracking-wider text-[var(--fg-secondary)] font-mono">
                Objetivo • {currentGuide.focus}
              </p>

              {/* Description */}
              <p className="text-xs text-[var(--fg-primary)]/90 font-sans leading-relaxed mt-5 bg-[var(--bg-subtle)] p-5 rounded-none border border-[var(--border-subtle)]">
                {currentGuide.description}
              </p>

              {/* Prerequisites */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[var(--fg-secondary)]">
                  Requisitos:
                </span>
                {currentGuide.prerequisites.map((req, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-sans bg-[var(--bg-subtle)] border border-[var(--border-subtle)] px-2.5 py-0.5 text-[var(--fg-primary)]"
                  >
                    {req}
                  </span>
                ))}
              </div>

              {/* Interactive Checkable Steps */}
              <div className="mt-6">
                <h4 className="text-[9px] font-extrabold text-[var(--fg-secondary)] tracking-[0.2em] uppercase font-sans mb-3.5">
                  Secuencia de instalación y uso (marca cada paso al completarlo)
                </h4>
                <ol className="space-y-3">
                  {currentGuide.steps.map((step, idx) => {
                    const stepKey = `${currentGuide.id}-${idx}`;
                    const isCompleted = !!completedSteps[stepKey];
                    const checkboxId = `playbook-step-${stepKey}`;

                    return (
                      <li
                        key={stepKey}
                        className={`p-4 rounded-none border transition-colors ${
                          isCompleted
                            ? 'bg-[var(--bg-subtle)] border-[var(--border-subtle)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <label
                            htmlFor={checkboxId}
                            className="flex items-start gap-3.5 cursor-pointer flex-1 min-w-0"
                          >
                            <input
                              id={checkboxId}
                              type="checkbox"
                              checked={isCompleted}
                              onChange={() => toggleStep(currentGuide.id, idx)}
                              className="sr-only peer"
                            />
                            <span
                              aria-hidden="true"
                              className={`w-5 h-5 rounded-none border flex items-center justify-center shrink-0 mt-0.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--accent-primary)] peer-focus-visible:outline-offset-2 ${
                                isCompleted
                                  ? 'bg-[var(--accent-success)] border-[var(--accent-success)] text-white'
                                  : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--fg-primary)]'
                              }`}
                            >
                              {isCompleted ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <span className="text-[10px] font-mono font-bold">{idx + 1}</span>
                              )}
                            </span>
                            <span
                              className={`text-xs font-sans leading-relaxed ${
                                isCompleted
                                  ? 'line-through decoration-[var(--fg-secondary)]/50 text-[var(--fg-secondary)]'
                                  : 'text-[var(--fg-primary)]'
                              }`}
                            >
                              {step.text}
                            </span>
                          </label>
                        </div>

                        {step.code && (
                          <div className="mt-3 ml-8 bg-[var(--bg-code)] text-slate-100 p-3 flex items-start justify-between gap-2 border border-[var(--border-strong)]/30">
                            <pre
                              role="region"
                              aria-label={`Código del paso ${idx + 1} de ${currentGuide.toolName}`}
                              tabIndex={0}
                              className="overflow-x-auto text-[11px] font-mono text-[var(--fg-code)] leading-relaxed flex-1"
                            >
                              <code>{step.code}</code>
                            </pre>
                            <button
                              type="button"
                              onClick={() => handleCopy(step.code!, stepKey)}
                              aria-label={`Copiar comando del paso ${idx + 1}`}
                              className="shrink-0 p-1.5 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                            >
                              {copiedKey === stepKey ? (
                                <Check className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Companion Quick-Start Terminal Card (Col: 5) */}
        <div className="lg:col-span-5 pt-1">
          <div className="bg-[var(--bg-subtle)] border border-[var(--border-subtle)] rounded-none p-5 space-y-4">
            <div className="flex items-start justify-between border-b border-[var(--border-subtle)] pb-3">
              <div>
                <span className="text-[8px] uppercase tracking-[0.15em] font-bold text-[var(--fg-secondary)] font-mono block">
                  Ficha de Ejecución Rápida
                </span>
                <h4 className="font-serif text-xl text-[var(--fg-primary)] mt-1">
                  {currentGuide.toolName}
                </h4>
              </div>
              <div className="w-9 h-9 bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
            </div>

            {/* Install command */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[var(--fg-secondary)] font-bold">
                  1. Instalación
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(currentGuide.installCommand, `install-${currentGuide.id}`)
                  }
                  className="text-[9px] font-mono uppercase text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer font-bold"
                >
                  {copiedKey === `install-${currentGuide.id}` ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" /> Copiar
                    </>
                  )}
                </button>
              </div>
              <pre
                role="region"
                aria-label={`Comando de instalación de ${currentGuide.toolName}`}
                tabIndex={0}
                className="bg-[var(--bg-code)] text-[var(--fg-code)] text-[11px] font-mono p-3 overflow-x-auto border border-[var(--border-strong)]/30"
              >
                <code>{currentGuide.installCommand}</code>
              </pre>
            </div>

            {/* Run command */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[var(--fg-secondary)] font-bold">
                  2. Primer Lanzamiento
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(currentGuide.runCommand, `run-${currentGuide.id}`)}
                  className="text-[9px] font-mono uppercase text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer font-bold"
                >
                  {copiedKey === `run-${currentGuide.id}` ? (
                    <>
                      <Check className="w-3 h-3" aria-hidden="true" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" /> Copiar
                    </>
                  )}
                </button>
              </div>
              <pre
                role="region"
                aria-label={`Comando de ejecución de ${currentGuide.toolName}`}
                tabIndex={0}
                className="bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--fg-primary)] text-[11px] font-mono p-3 overflow-x-auto"
              >
                <code>{currentGuide.runCommand}</code>
              </pre>
            </div>

            {/* Action buttons */}
            <div className="space-y-2 pt-2">
              {linkedEntity && (
                <button
                  type="button"
                  onClick={() => onSelectEntityOnMap(linkedEntity.id)}
                  className="w-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-fg)] font-sans font-bold uppercase tracking-wider text-[10px] py-3 px-4 rounded-none transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  Ubicar en Mapa del Ecosistema
                </button>
              )}

              <a
                href={currentGuide.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[var(--bg-surface)] hover:bg-[var(--bg-hover)] text-[var(--fg-primary)] border border-[var(--border-strong)] font-sans font-bold uppercase tracking-wider text-[10px] py-2.5 px-4 rounded-none transition-colors flex items-center justify-center gap-2"
              >
                Abrir Documentación / GitHub
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-[var(--bg-surface)] rounded-none p-3 border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--fg-secondary)] leading-relaxed">
              Licencia / Acceso:{' '}
              <strong className="text-[var(--fg-primary)]">{currentGuide.license}</strong> —{' '}
              {activeLab.tagline}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
