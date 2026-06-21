/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Beach } from '../types';
import { Search, ChevronRight, X, Clock, HelpCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BeachDirectoryProps {
  beaches: Beach[];
  selectedBeachId: string | null;
  onSelectBeach: (id: string | null) => void;
}

type FilterType = 'all' | 'dog_friendly' | 'restricted';
type SortKey = 'distance' | 'safety' | 'name';

export default function BeachDirectory({
  beaches,
  selectedBeachId,
  onSelectBeach,
}: BeachDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [maxDriveTime, setMaxDriveTime] = useState<number>(45);
  const [sortKey, setSortKey] = useState<SortKey>('distance');

  // Filter & Sort logic
  const filteredBeaches = useMemo(() => {
    return beaches
      .filter((beach) => {
        const matchesSearch =
          beach.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          beach.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'all' || beach.type === filterType;
        const matchesDriveTime = beach.drivingTime <= maxDriveTime;
        return matchesSearch && matchesType && matchesDriveTime;
      })
      .sort((a, b) => {
        if (sortKey === 'distance') {
          return a.drivingTime - b.drivingTime;
        } else if (sortKey === 'safety') {
          return b.dogSafetyRating - a.dogSafetyRating;
        } else {
          return a.name.localeCompare(b.name);
        }
      });
  }, [beaches, searchTerm, filterType, maxDriveTime, sortKey]);

  return (
    <div className="bg-white rounded-none border border-[#1A1A1A]/10 p-6 md:p-8">
      {/* Header with quick descriptors */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8 border-b border-[#1A1A1A]/10 pb-6">
        <div>
          <h3 className="font-serif italic text-3xl text-[#1A1A1A]">
            Catálogo de Playas y Regulaciones
          </h3>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#7B7B7B] font-sans mt-0.5">
            Clasificación sistemática de las costas del norte a menos de 45 minutos desde Perre
          </p>
        </div>

        {/* Clear indicators */}
        <div className="flex flex-wrap gap-2.5 text-[9px] uppercase tracking-wider font-mono">
          <div className="bg-[#FAF9F6] text-emerald-800 px-3.5 py-2 border border-emerald-600/30 flex items-center gap-1.5 font-bold">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            Acceso Autorizado Luso
          </div>
          <div className="bg-[#FAF9F6] text-amber-800 px-3.5 py-2 border border-amber-600/30 flex items-center gap-1.5 font-bold">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            Restricciones Diurnas (Verano)
          </div>
        </div>
      </div>

      {/* Control panel (Search, filter, sort) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8 bg-[#FAF9F6] border border-[#1A1A1A]/10 p-5">
        {/* Search */}
        <div className="md:col-span-4 relative">
          <input
            type="text"
            placeholder="Buscar arenal o municipio luso..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#1A1A1A]/20 rounded-none text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] placeholder-[#7B7B7B] transition-colors font-sans"
          />
          <Search className="w-4 h-4 text-[#7B7B7B] absolute left-3 top-3" />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-3 text-[#7B7B7B] hover:text-[#1A1A1A]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Dog Friendly vs Restricted */}
        <div className="md:col-span-3 flex bg-white border border-[#1A1A1A]/20 p-1">
          <button
            onClick={() => setFilterType('all')}
            className={`flex-1 text-[9px] uppercase tracking-wider font-mono font-bold text-center py-2 rounded-none transition-all cursor-pointer ${
              filterType === 'all'
                ? 'bg-[#1A1A1A] text-white'
                : 'text-[#7B7B7B] hover:text-[#1A1A1A]'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilterType('dog_friendly')}
            className={`flex-1 text-[9px] uppercase tracking-wider font-mono font-bold text-center py-2 rounded-none transition-all cursor-pointer ${
              filterType === 'dog_friendly'
                ? 'bg-emerald-700 text-white'
                : 'text-[#7B7B7B] hover:text-emerald-700'
            }`}
          >
            Suelto
          </button>
          <button
            onClick={() => setFilterType('restricted')}
            className={`flex-1 text-[9px] uppercase tracking-wider font-mono font-bold text-center py-2 rounded-none transition-all cursor-pointer ${
              filterType === 'restricted'
                ? 'bg-amber-600 text-white'
                : 'text-[#7B7B7B] hover:text-amber-700'
            }`}
          >
            Acotadas
          </button>
        </div>

        {/* Max driving duration slider */}
        <div className="md:col-span-3 flex flex-col justify-center px-1">
          <div className="flex items-center justify-between text-[9px] font-extrabold text-[#7B7B7B] tracking-[0.15em] font-sans mb-1.5">
            <span>DISTANCIA MÁXIMA:</span>
            <span className="text-[#1A1A1A] font-bold font-mono">{maxDriveTime} MIN</span>
          </div>
          <input
            type="range"
            min="15"
            max="45"
            step="5"
            value={maxDriveTime}
            onChange={(e) => setMaxDriveTime(Number(e.target.value))}
            className="w-full h-[2px] bg-[#E2E0D8] accent-[#1A1A1A] appearance-none cursor-pointer"
          />
        </div>

        {/* Sort select */}
        <div className="md:col-span-2 relative flex items-center bg-white border border-[#1A1A1A]/20 px-2">
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="w-full bg-none border-0 text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A] font-bold focus:outline-none focus:ring-0 py-2.5 pr-2 pl-1 cursor-pointer"
          >
            <option value="distance">🚕 Cercanía</option>
            <option value="safety">★ Seguridad</option>
            <option value="name">🔤 Nombre</option>
          </select>
        </div>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredBeaches.map((beach) => {
            const isSelected = selectedBeachId === beach.id;
            return (
              <motion.div
                layout
                key={beach.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={() => onSelectBeach(isSelected ? null : beach.id)}
                className={`group rounded-none border p-5 cursor-pointer flex flex-col justify-between transition-all duration-300 relative overflow-hidden h-72 ${
                  isSelected
                    ? 'border-[#1A1A1A] bg-[#E2E0D8]/20 ring-1 ring-[#1A1A1A]'
                    : 'border-[#1A1A1A]/10 hover:border-[#1A1A1A]/25 bg-white hover:bg-[#FAF9F6]/30'
                }`}
              >
                <div>
                  {/* Top tags */}
                  <div className="flex items-center justify-between mb-4 border-b border-[#1A1A1A]/5 pb-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[8px] font-bold uppercase tracking-[0.1em] py-0.5 px-2 rounded-none border ${
                        beach.type === 'dog_friendly'
                          ? 'bg-[#E2dfd4]/40 text-emerald-800 border-emerald-600/35'
                          : 'bg-[#FAF9F6] text-amber-800 border-amber-600/35'
                      }`}
                    >
                      {beach.type === 'dog_friendly' ? 'Disponible' : 'Ciertas Horas'}
                    </span>
                    <span className="text-[10px] font-mono text-[#7B7B7B] flex items-center gap-1 font-bold">
                      <Clock className="w-3.5 h-3.5 text-[#7B7B7B]/70" />
                      {beach.drivingTime} MIN
                    </span>
                  </div>

                  {/* Name and destination */}
                  <h4 className="font-serif italic text-lg leading-snug text-[#1A1A1A] min-h-12 group-hover:underline dec-1">
                    {beach.name}
                  </h4>
                  <p className="text-[9px] font-mono uppercase tracking-wider text-[#7B7B7B] -mt-1 block">
                    📍 {beach.city}
                  </p>

                  {/* Truncated description */}
                  <p className="text-xs text-[#1A1A1A]/80 font-sans mt-3 line-clamp-3 leading-relaxed">
                    {beach.description}
                  </p>
                </div>

                {/* Stars and Interactive Button */}
                <div className="mt-4 pt-3.5 border-t border-[#1A1A1A]/10 flex items-end justify-between">
                  <div>
                    <span className="text-[8px] font-bold font-mono uppercase tracking-wider text-[#7B7B7B]">
                      Confianzas
                    </span>
                    <div className="flex gap-0.5 text-[#1A1A1A] text-xs mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i}>
                          {i < beach.dogSafetyRating ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {isSelected ? 'Ver Mapa' : 'Explorar'}
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredBeaches.length === 0 && (
          <div className="col-span-full bg-[#FAF9F6] border border-dashed border-[#1A1A1A]/20 rounded-none p-12 text-center flex flex-col items-center justify-center">
            <HelpCircle className="w-8 h-8 text-[#7B7B7B] animate-pulse mb-3" />
            <p className="font-serif italic text-lg text-[#1A1A1A]">
              Sin correspondencias
            </p>
            <p className="text-xs text-[#7B7B7B] font-sans mt-1 leading-relaxed max-w-sm">
              No se han encontrado playas que satisfagan los criterios indicados. Prueba extendiendo el espectro de tiempo de coche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
