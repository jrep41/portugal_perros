/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Beach } from '../types';
import { MapPin, Compass, ArrowRight, Dog, Clock } from 'lucide-react';

interface InteractiveCoastalMapProps {
  beaches: Beach[];
  selectedBeachId: string | null;
  onSelectBeach: (id: string | null) => void;
}

export default function InteractiveCoastalMap({
  beaches,
  selectedBeachId,
  onSelectBeach,
}: InteractiveCoastalMapProps) {
  const selectedBeach = beaches.find((b) => b.id === selectedBeachId);

  return (
    <div className="bg-[#E2E0D8]/20 rounded-none border border-[#1A1A1A]/10 p-6 flex flex-col h-full min-h-[580px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-serif italic text-2xl text-[#1A1A1A] flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#1A1A1A] animate-spin-slow" />
            Mapa Interactivo de Accesibilidad
          </h3>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#7B7B7B] font-sans mt-0.5">
            Costas del Norte de Portugal desde Perre (Viana do Castelo)
          </p>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono tracking-wider uppercase font-bold text-[#1A1A1A]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-emerald-600 inline-block"></span>
            Libre
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-amber-500 inline-block"></span>
            Restringido
          </span>
        </div>
      </div>

      {/* Map Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 flex-1 items-stretch">
        {/* SVG Interactive Map (Col: 7) */}
        <div className="md:col-span-7 bg-[#FAF9F6] rounded-none border border-[#1A1A1A]/10 relative overflow-hidden flex items-center justify-center p-2 min-h-[380px] select-none">
          {/* Compass Rose SVG background */}
          <div className="absolute top-4 right-4 text-[#1A1A1A]/5 pointer-events-none">
            <Compass className="w-24 h-24 stroke-[1]" />
          </div>

          {/* Scale Indicator */}
          <div className="absolute bottom-3 right-3 bg-white border border-[#1A1A1A]/10 px-2 py-1 rounded-none text-[9px] font-mono text-[#7B7B7B] tracking-tight pointer-events-none">
            Escala: ~10 km
          </div>

          {/* SVG Map Canvas */}
          <svg
            viewBox="0 0 200 250"
            className="w-full max-w-[280px] md:max-w-xs h-auto relative z-10 filter drop-shadow-xs"
          >
            {/* Sea/Land divider background */}
            <defs>
              <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#faf7ee" />
                <stop offset="100%" stopColor="#e2dfd4" />
              </linearGradient>
              <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f3f6f9" />
                <stop offset="100%" stopColor="#e7edf3" />
              </linearGradient>
            </defs>

            {/* Ocean (Left side) */}
            <rect x="0" y="0" width="200" height="250" fill="url(#oceanGrad)" />

            {/* Land Mass Curve */}
            <path
              d="M 50,0 
                 Q 42,25 35,45 
                 Q 28,65 42,85
                 Q 50,110 40,125
                 Q 32,145 45,170
                 Q 55,190 48,210
                 Q 42,230 52,250 
                 L 200,250 
                 L 200,0 
                 Z"
              fill="url(#landGrad)"
              className="stroke-[#1A1A1A]/10 stroke-[0.8]"
            />

            {/* Ocean Waves details */}
            <path
              d="M15,30 Q20,28 25,30 M10,120 Q15,118 20,120 M12,190 Q17,188 22,190"
              fill="none"
              stroke="#1A1A1A"
              strokeOpacity="0.08"
              strokeWidth="0.8"
              strokeLinecap="round"
            />

            {/* Rio Minho */}
            <path
              d="M 33,26 Q 50,22 80,18 Q 120,25 150,15 L 160,0 L 40,0 Z"
              fill="#e7edf3"
              stroke="#1A1A1A"
              strokeOpacity="0.1"
              strokeWidth="0.7"
            />

            {/* Río Lima */}
            <path
              d="M 44,198 Q 70,202 120,195 Q 160,192 200,197 L 200,206 Q 160,201 120,204 Q 70,211 44,207 Z"
              fill="#e7edf3"
            />

            {/* Road network N13 Highway */}
            <path
              d="M 80,0 Q 60,60 55,120 Q 52,180 58,250"
              fill="none"
              stroke="#1A1A1A"
              strokeOpacity="0.12"
              strokeWidth="0.6"
              strokeDasharray="2,3"
            />

            {/* Perre */}
            <g>
              <circle cx="110" cy="190" r="8" className="fill-[#1A1A1A]/10 animate-ping" />
              <circle cx="110" cy="190" r="3" fill="#1A1A1A" />
              <text x="117" y="193" fill="#1A1A1A" fontSize="6.5" fontWeight="bold" className="font-sans tracking-wide">
                PERRE 🐾
              </text>
            </g>

            {/* Connecting lines from Perre to selected beach point */}
            {selectedBeach && (
              <motion.line
                initial={{ strokeDasharray: "3,3", strokeDashoffset: 100 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, ease: 'linear', repeat: Infinity, repeatType: 'loop' }}
                x1="110"
                y1="190"
                x2={selectedBeach.coordinates.x * 2}
                y2={selectedBeach.coordinates.y * 2.5}
                stroke="#1A1A1A"
                strokeWidth="0.8"
                strokeOpacity="0.5"
              />
            )}

            {/* Beach Pins */}
            {beaches.map((beach) => {
              const px = beach.coordinates.x * 2;
              const py = beach.coordinates.y * 2.5;
              const isSelected = selectedBeachId === beach.id;
              const markerColor = beach.type === 'dog_friendly' ? '#10b981' : '#f59e0b';

              return (
                <g
                  key={beach.id}
                  className="cursor-pointer group"
                  onClick={() => onSelectBeach(isSelected ? null : beach.id)}
                >
                  <circle
                    cx={px}
                    cy={py}
                    r={isSelected ? 5.5 : 3.5}
                    fill={markerColor}
                    className="transition-all duration-300 stroke-white stroke-[0.8]"
                  />
                  {isSelected && (
                    <circle
                      cx={px}
                      cy={py}
                      r="9"
                      fill="none"
                      stroke={markerColor}
                      strokeWidth="1"
                      className="animate-ping"
                    />
                  )}
                  {/* Small text label */}
                  <text
                    x={px}
                    y={py - 7}
                    textAnchor="middle"
                    fill="#1A1A1A"
                    fontSize={isSelected ? '5.5' : '4.5'}
                    fontWeight={isSelected ? 'bold' : 'normal'}
                    className="font-sans invisible group-hover:visible md:visible transition-all pointer-events-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]"
                  >
                    {beach.name.replace('Praia de ', '').replace('Praia da ', '')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Beach Details Card (Col: 5) */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {selectedBeach ? (
              <motion.div
                key={selectedBeach.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white rounded-none border border-[#1A1A1A]/10 p-5 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between border-b border-[#1A1A1A]/10 pb-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-none text-[8px] font-bold uppercase tracking-[0.1em] border ${
                        selectedBeach.type === 'dog_friendly'
                          ? 'bg-[#E2dfd4]/40 text-emerald-800 border-emerald-600/35'
                          : 'bg-[#FAF9F6] text-amber-800 border-amber-600/35'
                      }`}
                    >
                      <Dog className="w-3 h-3" />
                      {selectedBeach.type === 'dog_friendly' ? 'Libre Acceso' : 'Restricciones De Día'}
                    </span>
                    <span className="text-[#7B7B7B] text-[10px] font-mono tracking-wider flex items-center gap-1 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      {selectedBeach.drivingTime} MIN
                    </span>
                  </div>

                  <h4 className="font-serif text-3xl text-[#1A1A1A] mt-3 leading-tight">
                    {selectedBeach.name}
                  </h4>
                  <p className="text-[10px] uppercase tracking-wider text-[#7B7B7B] font-sans mt-1">
                    Ubicación 📍 {selectedBeach.city}
                  </p>

                  <p className="text-xs text-[#1A1A1A]/85 font-sans leading-relaxed mt-4">
                    {selectedBeach.description}
                  </p>

                  {selectedBeach.recommendedHours && (
                    <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-3.5 mt-4">
                      <p className="text-[8px] uppercase tracking-[0.1em] font-extrabold text-[#1A1A1A]">
                        ⚠️ Horario Recomendado en Verano:
                      </p>
                      <p className="text-xs font-mono font-bold text-[#1A1A1A]/90 mt-0.5">
                        {selectedBeach.recommendedHours}
                      </p>
                    </div>
                  )}

                  <div className="mt-5">
                    <p className="text-[8px] font-extrabold text-[#7B7B7B] uppercase tracking-[0.2em] font-sans">
                      Características destacadas
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {selectedBeach.highlights.map((h, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-mono uppercase tracking-wider bg-[#FAF9F6] text-[#1A1A1A]/80 px-2 py-0.5 rounded-none border border-[#1A1A1A]/10 font-bold"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                  <div>
                    <p className="text-[8px] text-[#7B7B7B] font-sans uppercase tracking-[0.15em]">
                      Confort canino
                    </p>
                    <div className="flex text-[#1A1A1A] gap-0.5 mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="text-xs">
                          {i < selectedBeach.dogSafetyRating ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectBeach(null)}
                    className="text-[9px] uppercase tracking-widest font-bold text-[#7B7B7B] hover:text-[#1A1A1A] flex items-center gap-1 transition-all"
                  >
                    Cerrar Detalle
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-[#FAF9F6]/50 rounded-none border border-dashed border-[#1A1A1A]/20 p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 bg-[#FAF9F6] border border-[#1A1A1A]/10 flex items-center justify-center text-[#7B7B7B] mb-4">
                  <MapPin className="w-5 h-5 animate-bounce" />
                </div>
                <h4 className="font-serif italic text-lg text-[#1A1A1A]">
                  Detalle de la Costa
                </h4>
                <p className="text-[11px] text-[#7B7B7B] font-sans mt-1 max-w-[200px] leading-relaxed">
                  Haz clic en cualquiera de los puntos activos del mapa o en la lista inferior para indagar las características del estuario.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
