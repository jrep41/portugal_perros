/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AIEntity, LabId } from '../types';
import { LABS } from '../data';
import {
  Compass,
  ArrowRight,
  Cpu,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

interface InteractiveEcosystemMapProps {
  entities: AIEntity[];
  selectedEntityId: string | null;
  onSelectEntity: (id: string | null) => void;
  onOpenInstructions: (entity: AIEntity) => void;
  onAnnounce: (msg: string) => void;
}

export default function InteractiveEcosystemMap({
  entities,
  selectedEntityId,
  onSelectEntity,
  onOpenInstructions,
  onAnnounce,
}: InteractiveEcosystemMapProps) {
  const [labFilter, setLabFilter] = useState<LabId | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleEntities =
    labFilter === 'all' ? entities : entities.filter((e) => e.lab === labFilter);
  const selectedEntity = entities.find((e) => e.id === selectedEntityId) ?? null;

  const handleCopyQuickStart = async (entity: AIEntity) => {
    try {
      await navigator.clipboard.writeText(entity.quickStartCommand);
      setCopiedId(entity.id);
      onAnnounce(`Comando rápido de ${entity.name} copiado.`);
      setTimeout(() => setCopiedId((curr) => (curr === entity.id ? null : curr)), 2000);
    } catch {
      onAnnounce('No se pudo copiar al portapapeles.');
    }
  };

  const getCategoryLabel = (category: AIEntity['category']) => {
    switch (category) {
      case 'model':
        return 'Modelo Frontera';
      case 'agent':
        return 'Agente Autónomo';
      case 'tool':
        return 'Herramienta Pública';
    }
  };

  return (
    <div className="bg-[var(--bg-surface)] rounded-none border border-[var(--border-subtle)] p-6 flex flex-col h-full min-h-[600px] shadow-xs">
      {/* Header & Lab Filter Legend */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-serif italic text-2xl md:text-3xl text-[var(--fg-primary)] flex items-center gap-2">
            <Compass
              className="w-5 h-5 text-[var(--accent-primary)] animate-spin-slow"
              aria-hidden="true"
            />
            Mapa Interactivo del Ecosistema IA
          </h2>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--fg-secondary)] font-sans mt-0.5">
            Cuatro polos de frontera: modelos, agentes y herramientas abiertas • Haz clic en cualquier nodo
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 text-[10px] font-mono tracking-wider uppercase font-bold"
          role="group"
          aria-label="Filtrar nodos del mapa por laboratorio"
        >
          <button
            type="button"
            aria-pressed={labFilter === 'all'}
            onClick={() => setLabFilter('all')}
            className={`px-2.5 py-1.5 border cursor-pointer transition-colors ${
              labFilter === 'all'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                : 'bg-[var(--bg-subtle)] text-[var(--fg-secondary)] border-[var(--border-subtle)] hover:text-[var(--fg-primary)]'
            }`}
          >
            Todos
          </button>
          {(Object.keys(LABS) as LabId[]).map((labId) => {
            const lab = LABS[labId];
            const active = labFilter === labId;
            return (
              <button
                key={labId}
                type="button"
                aria-pressed={active}
                onClick={() => setLabFilter(active ? 'all' : labId)}
                className={`px-2.5 py-1.5 border flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--fg-primary)] border-[var(--border-subtle)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 inline-block ring-1 ring-white/30"
                  style={{ backgroundColor: lab.color }}
                  aria-hidden="true"
                />
                {lab.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 12-Col Grid: SVG Map (7) + Detail Panel (5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-stretch">
        {/* Interactive SVG Constellation Map */}
        <div className="lg:col-span-7 bg-[var(--bg-subtle)] rounded-none border border-[var(--border-subtle)] relative overflow-hidden flex items-center justify-center p-4 min-h-[420px] select-none">
          {/* Top-left Status Badge */}
          <div className="absolute top-3 left-3 bg-[var(--bg-surface)]/95 border border-[var(--border-subtle)] px-2.5 py-1 text-[9px] font-mono text-[var(--fg-secondary)] uppercase tracking-wider pointer-events-none z-20">
            Cartografía Técnica 2026 • {visibleEntities.length} nodos activos
          </div>

          {/* Bottom-right Shape Legend */}
          <div className="absolute bottom-3 right-3 bg-[var(--bg-surface)]/95 border border-[var(--border-subtle)] px-2.5 py-1 text-[9px] font-mono text-[var(--fg-secondary)] tracking-tight pointer-events-none z-20 flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] inline-block" aria-hidden="true" />
              Modelo
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-[var(--accent-primary)] inline-block" aria-hidden="true" />
              Agente
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rotate-45 bg-[var(--accent-primary)] inline-block" aria-hidden="true" />
              Herramienta
            </span>
          </div>

          <svg
            viewBox="0 0 260 220"
            role="img"
            aria-label="Mapa interactivo con cuatro cuadrantes para Anthropic, OpenAI, Google DeepMind y DeepSeek"
            className="w-full max-w-[540px] h-auto relative z-10"
          >
            <defs>
              <pattern id="editorialGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="var(--svg-grid-stroke)"
                  strokeOpacity="0.07"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>

            {/* Architectural Grid Background */}
            <rect x="0" y="0" width="260" height="220" fill="url(#editorialGrid)" />

            {/* Quadrant Dividers */}
            <line
              x1="130"
              y1="6"
              x2="130"
              y2="214"
              stroke="var(--svg-grid-stroke)"
              strokeOpacity="0.18"
              strokeWidth="0.8"
              strokeDasharray="3,3"
            />
            <line
              x1="6"
              y1="110"
              x2="254"
              y2="110"
              stroke="var(--svg-grid-stroke)"
              strokeOpacity="0.18"
              strokeWidth="0.8"
              strokeDasharray="3,3"
            />

            {/* Interoperability Ring (MCP + A2A central nexus) */}
            <circle
              cx="130"
              cy="110"
              r="24"
              fill="var(--bg-surface)"
              stroke="var(--accent-primary)"
              strokeOpacity="0.45"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <text
              x="130"
              y="108"
              textAnchor="middle"
              fill="var(--accent-primary)"
              fontSize="5.2"
              fontWeight="bold"
              className="font-mono uppercase"
            >
              MCP / A2A
            </text>
            <text
              x="130"
              y="115"
              textAnchor="middle"
              fill="var(--fg-secondary)"
              fontSize="4.2"
              className="font-sans"
            >
              Estándares Abiertos
            </text>

            {/* Lab Hubs */}
            {(Object.keys(LABS) as LabId[]).map((labId) => {
              const lab = LABS[labId];
              const hx = lab.hubCoords.x * 2.6;
              const hy = lab.hubCoords.y * 2.2;
              const dimmed = labFilter !== 'all' && labFilter !== labId;

              return (
                <g key={labId} opacity={dimmed ? 0.25 : 1} className="transition-opacity">
                  <line
                    x1={hx}
                    y1={hy}
                    x2="130"
                    y2="110"
                    stroke={lab.color}
                    strokeOpacity="0.24"
                    strokeWidth="0.8"
                  />
                  <circle cx={hx} cy={hy} r="10.5" fill={lab.color} fillOpacity="0.14" />
                  <circle cx={hx} cy={hy} r="3.4" fill={lab.color} />
                  <text
                    x={hx}
                    y={hy - 12}
                    textAnchor="middle"
                    fill={lab.color}
                    fontSize="6.5"
                    fontWeight="bold"
                    className="font-mono uppercase tracking-wider"
                  >
                    {lab.shortName}
                  </text>
                </g>
              );
            })}

            {/* Static faint links from each visible entity to its Lab Hub */}
            {visibleEntities.map((entity) => {
              const lab = LABS[entity.lab];
              const hx = lab.hubCoords.x * 2.6;
              const hy = lab.hubCoords.y * 2.2;
              const px = entity.coordinates.x * 2.6;
              const py = entity.coordinates.y * 2.2;
              return (
                <line
                  key={`link-${entity.id}`}
                  x1={hx}
                  y1={hy}
                  x2={px}
                  y2={py}
                  stroke={lab.color}
                  strokeOpacity="0.28"
                  strokeWidth="0.7"
                />
              );
            })}

            {/* Animated active link from selected entity to its Lab Hub and center */}
            {selectedEntity && (
              <>
                <motion.line
                  initial={{ strokeDasharray: '3,3', strokeDashoffset: 60 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.4, ease: 'linear', repeat: Infinity }}
                  x1={LABS[selectedEntity.lab].hubCoords.x * 2.6}
                  y1={LABS[selectedEntity.lab].hubCoords.y * 2.2}
                  x2={selectedEntity.coordinates.x * 2.6}
                  y2={selectedEntity.coordinates.y * 2.2}
                  stroke={LABS[selectedEntity.lab].color}
                  strokeWidth="1.4"
                  strokeOpacity="0.95"
                />
                <motion.line
                  initial={{ strokeDasharray: '2,4', strokeDashoffset: 40 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
                  x1={selectedEntity.coordinates.x * 2.6}
                  y1={selectedEntity.coordinates.y * 2.2}
                  x2="130"
                  y2="110"
                  stroke="var(--accent-primary)"
                  strokeWidth="0.9"
                  strokeOpacity="0.55"
                />
              </>
            )}

            {/* Entity Pins */}
            {visibleEntities.map((entity) => {
              const px = entity.coordinates.x * 2.6;
              const py = entity.coordinates.y * 2.2;
              const isSelected = selectedEntityId === entity.id;
              const labColor = LABS[entity.lab].color;
              const shortLabel = entity.name
                .replace(' y Familia 5.5', '')
                .replace(' y Familia GPT-6', '')
                .replace(' (Carbon, Neon y Hydrogen)', '')
                .replace(' (20B/120B) & Whisper', '')
                .replace(' (FlashMLA, DeepEP, 3FS)', '')
                .replace(' y Destilados (MIT)', '')
                .replace(' & Agent Teams', '')
                .replace(' & Agents API', '')
                .replace('Google ', '')
                .replace('OpenAI ', '');

              return (
                <g
                  key={entity.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${entity.name} (${LABS[entity.lab].name})`}
                  aria-pressed={isSelected}
                  className="cursor-pointer group focus:outline-none"
                  onClick={() => onSelectEntity(isSelected ? null : entity.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      onSelectEntity(isSelected ? null : entity.id);
                    }
                    if (e.key === ' ') {
                      e.preventDefault();
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === ' ') {
                      onSelectEntity(isSelected ? null : entity.id);
                    }
                  }}
                >
                  <circle cx={px} cy={py} r="10" fill="transparent" />

                  {isSelected && (
                    <circle
                      cx={px}
                      cy={py}
                      r="9.5"
                      fill="none"
                      stroke={labColor}
                      strokeWidth="1.2"
                      className="animate-ping"
                    />
                  )}

                  {entity.category === 'model' && (
                    <circle
                      cx={px}
                      cy={py}
                      r={isSelected ? 5.6 : 4.1}
                      fill={labColor}
                      stroke="var(--bg-surface)"
                      strokeWidth="1.3"
                      className="transition-all"
                    />
                  )}
                  {entity.category === 'agent' && (
                    <rect
                      x={px - (isSelected ? 5 : 3.7)}
                      y={py - (isSelected ? 5 : 3.7)}
                      width={isSelected ? 10 : 7.4}
                      height={isSelected ? 10 : 7.4}
                      fill={labColor}
                      stroke="var(--bg-surface)"
                      strokeWidth="1.3"
                      className="transition-all"
                    />
                  )}
                  {entity.category === 'tool' && (
                    <rect
                      x={px - (isSelected ? 4.6 : 3.5)}
                      y={py - (isSelected ? 4.6 : 3.5)}
                      width={isSelected ? 9.2 : 7}
                      height={isSelected ? 9.2 : 7}
                      transform={`rotate(45 ${px} ${py})`}
                      fill={labColor}
                      stroke="var(--bg-surface)"
                      strokeWidth="1.3"
                      className="transition-all"
                    />
                  )}

                  <text
                    x={px}
                    y={py > 175 ? py + 12 : py < 30 ? py + 11 : py - 8}
                    textAnchor="middle"
                    fill="var(--fg-primary)"
                    fontSize={isSelected ? '5.4' : '4.5'}
                    fontWeight={isSelected ? 'bold' : '600'}
                    style={{
                      filter: 'drop-shadow(0 1px 1px var(--svg-text-shadow))',
                    }}
                    className="font-sans pointer-events-none"
                  >
                    {shortLabel.length > 22 ? `${shortLabel.slice(0, 21)}…` : shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details Card (Col: 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {selectedEntity ? (
              <motion.div
                key={selectedEntity.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="bg-[var(--bg-subtle)]/50 rounded-none border border-[var(--border-subtle)] p-5 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between border-b border-[var(--border-subtle)] pb-3 gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-[8px] font-mono font-bold uppercase tracking-[0.1em] text-white"
                      style={{ backgroundColor: LABS[selectedEntity.lab].color }}
                    >
                      <Cpu className="w-3 h-3" aria-hidden="true" />
                      {LABS[selectedEntity.lab].name} • {getCategoryLabel(selectedEntity.category)}
                    </span>
                    <span className="text-[var(--fg-secondary)] text-[9px] font-mono tracking-wider font-bold uppercase shrink-0">
                      {selectedEntity.contextWindow}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl text-[var(--fg-primary)] mt-3 leading-tight">
                    {selectedEntity.name}
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--fg-secondary)] font-mono mt-1">
                    {selectedEntity.licenseOrTier}
                    {selectedEntity.inputCostPer1M !== null &&
                      selectedEntity.inputCostPer1M > 0 &&
                      ` • $${selectedEntity.inputCostPer1M} / $${selectedEntity.outputCostPer1M} por 1M`}
                    {selectedEntity.inputCostPer1M === 0 && ' • $0 (Ejecución Local / Gratuito)'}
                  </p>

                  <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mt-4">
                    {selectedEntity.summary}
                  </p>

                  {/* Copyable Quick-Start Snippet */}
                  <div className="bg-[var(--bg-code)] border border-[var(--border-strong)]/40 rounded-none p-3.5 mt-4">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[8px] uppercase tracking-[0.15em] font-extrabold text-slate-300 flex items-center gap-1">
                        <Terminal className="w-3 h-3 text-teal-300" aria-hidden="true" />
                        Comando de Arranque
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyQuickStart(selectedEntity)}
                        className="text-[9px] font-mono uppercase tracking-wider text-white hover:text-teal-300 flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === selectedEntity.id ? (
                          <>
                            <Check className="w-3 h-3 text-teal-300" aria-hidden="true" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            Copiar
                          </>
                        )}
                      </button>
                    </div>
                    <pre
                      role="region"
                      aria-label={`Comando de inicio rápido de ${selectedEntity.name}`}
                      tabIndex={0}
                      className="text-[11px] font-mono text-[var(--fg-code)] overflow-x-auto pb-0.5"
                    >
                      <code>{selectedEntity.quickStartCommand}</code>
                    </pre>
                  </div>

                  {/* Highlights */}
                  <div className="mt-4">
                    <p className="text-[8px] font-extrabold text-[var(--fg-secondary)] uppercase tracking-[0.2em] font-sans">
                      Capacidades clave
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {selectedEntity.highlights.map((h, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-mono uppercase tracking-wider bg-[var(--bg-surface)] text-[var(--fg-primary)] px-2 py-0.5 rounded-none border border-[var(--border-subtle)] font-bold"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenInstructions(selectedEntity)}
                      className="flex-1 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-fg)] text-[10px] font-sans font-bold uppercase tracking-wider py-2.5 px-3 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Ver Instrucciones Paso a Paso
                    </button>
                    <a
                      href={selectedEntity.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir documentación oficial de ${selectedEntity.name}`}
                      className="bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--fg-primary)] px-3 py-2.5 hover:bg-[var(--bg-hover)] transition-colors flex items-center justify-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] text-[var(--fg-secondary)] font-sans uppercase tracking-[0.15em]">
                        Nivel de Autonomía / Impacto
                      </p>
                      <div
                        className="flex text-[var(--accent-primary)] gap-0.5 mt-0.5"
                        aria-label={`${selectedEntity.autonomyRating} de 5 estrellas`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="text-xs" aria-hidden="true">
                            {i < selectedEntity.autonomyRating ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectEntity(null)}
                      className="text-[9px] uppercase tracking-widest font-bold text-[var(--fg-secondary)] hover:text-[var(--accent-primary)] flex items-center gap-1 transition-all cursor-pointer"
                    >
                      Cerrar Detalle
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-[var(--bg-subtle)]/50 rounded-none border border-dashed border-[var(--border-strong)] p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)] mb-4">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif italic text-lg text-[var(--fg-primary)]">
                  Inspector del Ecosistema
                </h3>
                <p className="text-[11px] text-[var(--fg-secondary)] font-sans mt-1.5 max-w-[240px] leading-relaxed">
                  Selecciona cualquier nodo en los cuatro cuadrantes (Anthropic, OpenAI, DeepMind o DeepSeek) para ver tarifas, capacidades y comandos de uso inmediato.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
