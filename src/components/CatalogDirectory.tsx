/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { AIEntity, EntityCategory, LabId } from '../types';
import { LABS } from '../data';
import {
  Search,
  ChevronRight,
  X,
  HelpCircle,
  CheckCircle,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CatalogDirectoryProps {
  entities: AIEntity[];
  selectedEntityId: string | null;
  onSelectEntityOnMap: (id: string | null) => void;
  onOpenInstructions: (entity: AIEntity) => void;
}

type CategoryFilter = 'all' | EntityCategory;
type AccessFilter = 'all' | 'open_or_free' | 'api_cloud';
type SortKey = 'autonomy' | 'cost' | 'name' | 'lab';

export default function CatalogDirectory({
  entities,
  selectedEntityId,
  onSelectEntityOnMap,
  onOpenInstructions,
}: CatalogDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [labFilter, setLabFilter] = useState<LabId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [accessFilter, setAccessFilter] = useState<AccessFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('autonomy');

  const filteredEntities = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return entities
      .filter((entity) => {
        const matchesSearch =
          !q ||
          entity.name.toLowerCase().includes(q) ||
          entity.summary.toLowerCase().includes(q) ||
          LABS[entity.lab].name.toLowerCase().includes(q) ||
          entity.highlights.some((h) => h.toLowerCase().includes(q));

        const matchesLab = labFilter === 'all' || entity.lab === labFilter;
        const matchesCategory = categoryFilter === 'all' || entity.category === categoryFilter;
        const matchesAccess =
          accessFilter === 'all' ||
          (accessFilter === 'open_or_free'
            ? entity.accessType === 'open_source' || entity.accessType === 'public_free'
            : entity.accessType === 'api_cloud');

        return matchesSearch && matchesLab && matchesCategory && matchesAccess;
      })
      .sort((a, b) => {
        if (sortKey === 'autonomy') {
          return b.autonomyRating - a.autonomyRating || a.name.localeCompare(b.name);
        }
        if (sortKey === 'cost') {
          const costA = a.inputCostPer1M ?? 0;
          const costB = b.inputCostPer1M ?? 0;
          return costA - costB || a.name.localeCompare(b.name);
        }
        if (sortKey === 'lab') {
          return a.lab.localeCompare(b.lab) || a.name.localeCompare(b.name);
        }
        return a.name.localeCompare(b.name);
      });
  }, [entities, searchTerm, labFilter, categoryFilter, accessFilter, sortKey]);

  const getCategoryLabel = (cat: EntityCategory) => {
    switch (cat) {
      case 'model':
        return 'Modelo';
      case 'agent':
        return 'Agente';
      case 'tool':
        return 'Herramienta';
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setLabFilter('all');
    setCategoryFilter('all');
    setAccessFilter('all');
  };

  return (
    <div className="bg-white rounded-none border border-[#1A1A1A]/10 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8 border-b border-[#1A1A1A]/10 pb-6">
        <div>
          <h2 className="font-serif italic text-3xl text-[#1A1A1A]">
            Catálogo de Modelos, Agentes y Herramientas
          </h2>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#7B7B7B] font-sans mt-0.5">
            Índice completo y filtrable de Anthropic, OpenAI, Google DeepMind y DeepSeek • {filteredEntities.length} de {entities.length} elementos
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 text-[9px] uppercase tracking-wider font-mono">
          <div className="bg-[#FAF9F6] text-emerald-900 px-3.5 py-2 border border-emerald-700/30 flex items-center gap-1.5 font-bold">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
            Open Source / Dominio Público
          </div>
          <div className="bg-[#FAF9F6] text-[#1A1A1A] px-3.5 py-2 border border-[#1A1A1A]/20 flex items-center gap-1.5 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0" aria-hidden="true" />
            Instrucciones en 1 Clic
          </div>
        </div>
      </div>

      {/* Control Panel inside semantic <search> */}
      <search aria-label="Filtrar catálogo de modelos, agentes y herramientas">
        <div className="space-y-4 mb-8 bg-[#FAF9F6] border border-[#1A1A1A]/10 p-5">
          {/* Row 1: Search, Category, Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search input */}
            <div className="md:col-span-5 relative">
              <label htmlFor="catalog-search-input" className="visually-hidden">
                Buscar modelo, agente, herramienta o protocolo
              </label>
              <input
                id="catalog-search-input"
                type="search"
                placeholder="Buscar modelo, agente, CLI, MCP, Ollama..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 bg-white border border-[#1A1A1A]/20 rounded-none text-xs text-[#1A1A1A] placeholder-[#7B7B7B] transition-colors font-sans"
              />
              <Search
                className="w-4 h-4 text-[#7B7B7B] absolute left-3 top-3 pointer-events-none"
                aria-hidden="true"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-2.5 p-0.5 text-[#7B7B7B] hover:text-[#1A1A1A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Category segmented control */}
            <div
              className="md:col-span-4 flex bg-white border border-[#1A1A1A]/20 p-1"
              role="group"
              aria-label="Filtrar por categoría"
            >
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'model', label: 'Modelos' },
                  { id: 'agent', label: 'Agentes' },
                  { id: 'tool', label: 'Herram.' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={categoryFilter === opt.id}
                  onClick={() => setCategoryFilter(opt.id)}
                  className={`flex-1 text-[9px] uppercase tracking-wider font-mono font-bold text-center py-2 rounded-none transition-all cursor-pointer ${
                    categoryFilter === opt.id
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#7B7B7B] hover:text-[#1A1A1A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Sort Select */}
            <div className="md:col-span-3 flex items-center bg-white border border-[#1A1A1A]/20 px-2.5">
              <label htmlFor="catalog-sort-select" className="visually-hidden">
                Ordenar resultados
              </label>
              <select
                id="catalog-sort-select"
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                className="w-full bg-transparent border-0 text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A] font-bold py-2.5 cursor-pointer"
              >
                <option value="autonomy">Orden: Impacto / Autonomía</option>
                <option value="cost">Orden: Menor Coste</option>
                <option value="lab">Orden: Laboratorio</option>
                <option value="name">Orden: Alfabético (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Lab Filter Pills + Access Type */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#1A1A1A]/10">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filtrar por empresa"
            >
              <button
                type="button"
                aria-pressed={labFilter === 'all'}
                onClick={() => setLabFilter('all')}
                className={`px-3 py-1.5 text-[9px] font-mono uppercase tracking-wider border cursor-pointer ${
                  labFilter === 'all'
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold'
                    : 'bg-white text-[#7B7B7B] border-[#1A1A1A]/15 hover:text-[#1A1A1A]'
                }`}
              >
                4 Laboratorios
              </button>
              {(Object.keys(LABS) as LabId[]).map((labId) => {
                const lab = LABS[labId];
                const isSelected = labFilter === labId;
                return (
                  <button
                    key={labId}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setLabFilter(isSelected ? 'all' : labId)}
                    className={`px-3 py-1.5 text-[9px] font-mono uppercase tracking-wider border flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/15 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-2 h-2 inline-block"
                      style={{ backgroundColor: lab.color }}
                      aria-hidden="true"
                    />
                    {lab.name}
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center gap-1 bg-white border border-[#1A1A1A]/15 p-1 self-start sm:self-auto"
              role="group"
              aria-label="Filtrar por tipo de acceso"
            >
              <button
                type="button"
                aria-pressed={accessFilter === 'all'}
                onClick={() => setAccessFilter('all')}
                className={`px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider cursor-pointer ${
                  accessFilter === 'all'
                    ? 'bg-[#1A1A1A] text-white font-bold'
                    : 'text-[#7B7B7B] hover:text-[#1A1A1A]'
                }`}
              >
                Todo Acceso
              </button>
              <button
                type="button"
                aria-pressed={accessFilter === 'open_or_free'}
                onClick={() => setAccessFilter('open_or_free')}
                className={`px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider cursor-pointer ${
                  accessFilter === 'open_or_free'
                    ? 'bg-emerald-800 text-white font-bold'
                    : 'text-[#7B7B7B] hover:text-emerald-800'
                }`}
              >
                Open / Público
              </button>
              <button
                type="button"
                aria-pressed={accessFilter === 'api_cloud'}
                onClick={() => setAccessFilter('api_cloud')}
                className={`px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider cursor-pointer ${
                  accessFilter === 'api_cloud'
                    ? 'bg-[#1A1A1A] text-white font-bold'
                    : 'text-[#7B7B7B] hover:text-[#1A1A1A]'
                }`}
              >
                API Cloud
              </button>
            </div>
          </div>
        </div>
      </search>

      {/* Grid listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredEntities.map((entity) => {
            const isSelected = selectedEntityId === entity.id;
            const lab = LABS[entity.lab];
            const isOpen =
              entity.accessType === 'open_source' || entity.accessType === 'public_free';

            return (
              <motion.article
                layout
                key={entity.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`group rounded-none border p-5 flex flex-col justify-between transition-all duration-200 relative overflow-hidden min-h-[290px] ${
                  isSelected
                    ? 'border-[#1A1A1A] bg-[#E2E0D8]/20 ring-1 ring-[#1A1A1A]'
                    : 'border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 bg-white hover:bg-[#FAF9F6]/40'
                }`}
              >
                <div>
                  {/* Top tags */}
                  <div className="flex items-center justify-between mb-3.5 border-b border-[#1A1A1A]/5 pb-2 gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-[8px] font-mono font-bold uppercase tracking-[0.1em] py-0.5 px-2 rounded-none border"
                      style={{
                        borderColor: `${lab.color}45`,
                        color: lab.color,
                        backgroundColor: `${lab.color}10`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 inline-block"
                        style={{ backgroundColor: lab.color }}
                        aria-hidden="true"
                      />
                      {lab.shortName}
                    </span>

                    <span
                      className={`text-[8px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 border ${
                        isOpen
                          ? 'bg-emerald-900/5 text-emerald-900 border-emerald-700/30'
                          : 'bg-[#FAF9F6] text-[#7B7B7B] border-[#1A1A1A]/15'
                      }`}
                    >
                      {getCategoryLabel(entity.category)} •{' '}
                      {entity.accessType === 'open_source'
                        ? 'Open'
                        : entity.accessType === 'public_free'
                        ? 'Pública'
                        : 'API'}
                    </span>
                  </div>

                  {/* Name & Specs */}
                  <h3 className="font-serif italic text-lg leading-snug text-[#1A1A1A]">
                    {entity.name}
                  </h3>
                  <p className="text-[9px] font-mono uppercase tracking-wider text-[#7B7B7B] mt-1">
                    {entity.contextWindow}
                    {entity.inputCostPer1M !== null && entity.inputCostPer1M > 0
                      ? ` • $${entity.inputCostPer1M}/$${entity.outputCostPer1M} por 1M`
                      : ' • Gratis / Local'}
                  </p>

                  {/* Summary */}
                  <p className="text-xs text-[#1A1A1A]/80 font-sans mt-3 line-clamp-3 leading-relaxed">
                    {entity.summary}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-5 pt-3.5 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenInstructions(entity)}
                    className="text-[10px] font-sans font-bold uppercase tracking-wider bg-[#1A1A1A] text-white px-3 py-2 hover:bg-opacity-90 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3 h-3" aria-hidden="true" />
                    Instrucciones
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectEntityOnMap(entity.id)}
                    className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer py-1.5 px-1"
                  >
                    Ver en Mapa
                    <ChevronRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filteredEntities.length === 0 && (
          <div className="col-span-full bg-[#FAF9F6] border border-dashed border-[#1A1A1A]/20 rounded-none p-12 text-center flex flex-col items-center justify-center">
            <HelpCircle className="w-8 h-8 text-[#7B7B7B] mb-3" aria-hidden="true" />
            <p className="font-serif italic text-lg text-[#1A1A1A]">
              Sin correspondencias en el catálogo
            </p>
            <p className="text-xs text-[#7B7B7B] font-sans mt-1 leading-relaxed max-w-sm">
              No se encontraron modelos ni herramientas con los filtros actuales.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-[10px] font-mono uppercase tracking-wider font-bold bg-[#1A1A1A] text-white px-4 py-2 cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
