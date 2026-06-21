/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ItineraryDay, Beach } from '../types';
import { Calendar, Compass, Sparkles, Dog } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ItineraryPlannerProps {
  days: ItineraryDay[];
  beaches: Beach[];
  onSelectBeach: (id: string | null) => void;
}

export default function ItineraryPlanner({
  days,
  beaches,
  onSelectBeach,
}: ItineraryPlannerProps) {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [completedActivities, setCompletedActivities] = useState<Record<string, boolean>>({});

  const toggleActivity = (dayIndex: number, actIdx: number) => {
    const key = `${dayIndex}-${actIdx}`;
    setCompletedActivities((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getDayTagStyle = (tag: ItineraryDay['tag']) => {
    switch (tag) {
      case 'coastal':
        return 'bg-[#E2dfd4]/40 text-[#1A1A1A] border-[#1A1A1A]/20';
      case 'interior':
        return 'bg-[#FAF9F6] text-[#1A1A1A] border-[#1A1A1A]/15';
      case 'nature':
        return 'bg-[#FAF9F6] text-[#1A1A1A] border-[#1A1A1A]/20';
      case 'cultural':
        return 'bg-[#FAF9F6] text-[#1A1A1A] border-[#1A1A1A]/25';
    }
  };

  const getDayTagIcon = (tag: ItineraryDay['tag']) => {
    switch (tag) {
      case 'coastal':
        return '🌊';
      case 'interior':
        return '🏡';
      case 'nature':
        return '🌲';
      case 'cultural':
        return '🏰';
    }
  };

  const currentDay = days.find((d) => d.day === activeDay)!;
  const recommendedBeach = currentDay.recommendedBeachId
    ? beaches.find((b) => b.id === currentDay.recommendedBeachId)
    : null;

  return (
    <div className="bg-white rounded-none border border-[#1A1A1A]/10 p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-[#1A1A1A]/10 pb-6 mb-6">
        <div>
          <h3 className="font-serif italic text-3xl text-[#1A1A1A] flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-[#1A1A1A]" />
            Itinerario Literario de 9 Días
          </h3>
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#7B7B7B] font-sans mt-0.5">
            Una travesía que intercala los arenales atlánticos con la quietud arbolada de Viana
          </p>
        </div>

        {/* Dynamic score summary */}
        <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none px-4 py-2.5 flex items-center gap-2 text-xs">
          <Sparkles className="w-4 h-4 text-[#1A1A1A] animate-pulse" />
          <span className="font-sans text-[11px] text-[#1A1A1A]">
            Actividades marcadas:{' '}
            <strong className="text-[#1A1A1A] font-mono font-bold">
              {Object.values(completedActivities).filter(Boolean).length}
            </strong>
          </span>
        </div>
      </div>

      {/* Grid Timeline navigation */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none select-none border-b border-[#1A1A1A]/10 mb-8">
        {days.map((day) => {
          const isActive = day.day === activeDay;
          const isDone = day.activities.every((_, idx) => completedActivities[`${day.day}-${idx}`]);

          return (
            <button
              key={day.day}
              onClick={() => setActiveDay(day.day)}
              className={`pt-3.5 pb-2.5 px-4 rounded-none flex flex-col items-center justify-center min-w-[72px] shrink-0 border transition-all duration-300 relative cursor-pointer ${
                isActive
                  ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white scale-102 font-bold'
                  : 'bg-[#FAF9F6] hover:bg-slate-100 border-[#1A1A1A]/10 text-[#7B7B7B] hover:text-[#1A1A1A]'
              }`}
            >
              <span className="text-[9px] uppercase tracking-[0.15em] font-bold font-sans mb-0.5">
                Jornada
              </span>
              <span className="text-lg font-serif font-light">{day.day}</span>
              <span className="text-[10px] mt-1">{getDayTagIcon(day.tag)}</span>
              {isDone && (
                <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Day Display Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Day description (Col: 7) */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Day Badge & Focus */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={`inline-flex items-center gap-1 text-[8px] font-bold uppercase tracking-[0.1em] py-0.5 px-2.5 rounded-none border ${getDayTagStyle(
                    currentDay.tag
                  )}`}
                >
                  {getDayTagIcon(currentDay.tag)} {currentDay.tag === 'coastal' ? 'Playa y Costa' : currentDay.tag === 'nature' ? 'Naturaleza Salvaje' : currentDay.tag === 'interior' ? 'Valle Interior' : 'Pueblo Histórico'}
                </span>
                <span className="text-[9px] font-mono tracking-wide uppercase bg-[#FAF9F6] border border-[#1A1A1A]/10 text-[#7B7B7B] px-2 py-0.5 rounded-none">
                  {currentDay.tag === 'interior' || currentDay.tag === 'cultural' ? '🌿 Resguardo del Viento' : '💨 Influencia Atlántica'}
                </span>
              </div>

              {/* Title */}
              <h4 className="font-serif italic text-3xl text-[#1A1A1A] leading-tight mb-2">
                {currentDay.title}
              </h4>
              <p className="text-[10px] uppercase tracking-wider text-[#7B7B7B] font-mono">
                📍 Norte de Portugal • Enfoque: {currentDay.focus}
              </p>

              {/* Description */}
              <p className="text-xs text-[#1A1A1A]/85 font-sans leading-relaxed mt-5 bg-[#FAF9F6]/60 p-5 rounded-none border border-[#1A1A1A]/10">
                {currentDay.description}
              </p>

              {/* Activities Checklist */}
              <div className="mt-6">
                <h5 className="text-[9px] font-extrabold text-[#7B7B7B] tracking-[0.2em] uppercase font-sans mb-3.5">
                  Bitácora de actividades planificadas
                </h5>
                <div className="space-y-2.5">
                  {currentDay.activities.map((activity, idx) => {
                    const isCompleted = !!completedActivities[`${activeDay}-${idx}`];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleActivity(activeDay, idx)}
                        className={`p-3.5 rounded-none border cursor-pointer select-none flex items-start gap-4 transition-colors ${
                          isCompleted
                            ? 'bg-[#FAF9F6] border-[#1A1A1A]/10 text-[#7B7B7B]'
                            : 'bg-white hover:bg-[#FAF9F6] border-[#1A1A1A]/15 text-[#1A1A1A]'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-none border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isCompleted
                              ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                              : 'border-[#1A1A1A]/35 bg-white'
                          }`}
                        >
                          {isCompleted && (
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
                        <span className={`text-xs font-sans leading-relaxed ${isCompleted ? 'line-through decoration-[#1A1A1A]/30 text-[#7B7B7B]' : 'text-[#1A1A1A]/95'}`}>
                          {activity}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Recommended Beach widget linking map & listing (Col: 5) */}
        <div className="lg:col-span-5 pt-2">
          {recommendedBeach ? (
            <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-5 space-y-4">
              <div className="flex items-start justify-between border-b border-[#1A1A1A]/10 pb-3">
                <div>
                  <span className="text-[8px] uppercase tracking-[0.15em] font-bold text-[#7B7B7B] font-mono block">
                    Parada de Costas Sugerida
                  </span>
                  <h4 className="font-serif text-xl text-[#1A1A1A] mt-1">
                    {recommendedBeach.name}
                  </h4>
                </div>
                <div className="w-9 h-9 bg-white border border-[#1A1A1A]/15 flex items-center justify-center text-xs shadow-xs">
                  🌴
                </div>
              </div>

              <p className="text-[11px] text-[#1A1A1A]/80 font-sans leading-relaxed line-clamp-3">
                {recommendedBeach.description}
              </p>

              {/* Action buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => onSelectBeach(recommendedBeach.id)}
                  className="w-full bg-[#1A1A1A] hover:bg-opacity-90 text-white font-sans font-bold uppercase tracking-wider text-[10px] py-3 px-4 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Orientar en Mapa de Bahia
                </button>
              </div>

              <div className="bg-white rounded-none p-3 border border-[#1A1A1A]/10 text-[10px] font-mono text-[#7B7B7B] flex items-center gap-2">
                <span className="text-[#1A1A1A] shrink-0 text-[11px]">🚙</span>
                <span>
                  Trayecto estimado de <strong>{recommendedBeach.drivingTime} minutos</strong> en coche desde el cuartel de Perre.
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-[#FAF9F6]/50 border border-dashed border-[#1A1A1A]/20 rounded-none p-6 text-center space-y-3.5">
              <div className="text-xl">🌱</div>
              <p className="font-serif italic text-base text-[#1A1A1A]">
                Jornada de Campo o Historia
              </p>
              <p className="text-[11px] text-[#7B7B7B] font-sans leading-relaxed max-w-[220px] mx-auto">
                Hoy corresponde guarecerse tierra adentro en valles umbríos de robledales o villas góticas como Ponte de Lima. Un descanso del salitre marino ideal para recuperar el vigor de tu fiel can.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
