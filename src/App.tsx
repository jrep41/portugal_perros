/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

declare module 'react/jsx-runtime' {
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
  export function jsxDEV(type: any, props: any, key?: any): any;
}

import { useState } from 'react';
import { BEACH_LIST, ITINERARY_DAYS, WEATHER_DATA } from './data';
import WeatherWidget from './components/WeatherWidget';
import InteractiveCoastalMap from './components/InteractiveCoastalMap';
import BeachDirectory from './components/BeachDirectory';
import ItineraryPlanner from './components/ItineraryPlanner';
import PetChecklist from './components/PetChecklist';
import { Dog, Share2, Mail, MapPin } from 'lucide-react';

export default function App() {
  const [selectedBeachId, setSelectedBeachId] = useState<string | null>(null);

  const handleSelectBeach = (id: string | null) => {
    setSelectedBeachId(id);
    if (id) {
      const mapElement = document.getElementById('map-explore-section');
      if (mapElement) {
        mapElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Guía de Viaje con Perros - Norte de Portugal',
        text: 'Descubre las mejores playas dog-friendly, la previsión del tiempo de verano y un itinerario de 9 días alrededor de Perre.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace de la guía copiado al portapapeles! 🐾');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans flex flex-col">
      {/* Top Editorial Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-[#1A1A1A]/10 bg-[#FAF9F6] z-20">
        <span className="text-[10px] tracking-[0.2em] font-bold uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#1A1A1A]"></span>
          Exploración / Verano 2026
        </span>
        <div className="hidden md:flex gap-8 text-[11px] font-medium uppercase tracking-[0.15em]">
          <a href="#welcome-section" className="hover:opacity-70 transition-opacity">Portada</a>
          <a href="#map-explore-section" className="hover:opacity-70 transition-opacity">Guía de Playas</a>
          <a href="#itinerary-section" className="hover:opacity-70 transition-opacity">Itinerario</a>
          <a href="#directory-section" className="hover:opacity-70 transition-opacity">Catálogo</a>
        </div>
        <span className="text-[10px] tracking-[0.2em] font-bold uppercase underline underline-offset-4 cursor-pointer hover:opacity-70" onClick={handleShare}>
          Compartir
        </span>
      </nav>

      {/* Main Luxury Container */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-10 space-y-12 flex-1">
        
        {/* Header Section */}
        <header className="border-b border-[#1A1A1A]/10 pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#7B7B7B] font-medium">
                PÓRTICO INFORMATIVO • PORTUGAL PET TRAVEL
              </span>
            </div>
            
            <h1 className="font-serif leading-[0.95] tracking-tight text-6xl sm:text-8xl text-[#1A1A1A] font-light">
              Portugal <br /> <span className="italic font-normal">con Perros.</span>
            </h1>

            <div className="flex items-center gap-4 py-2">
              <div className="h-[1px] w-12 bg-[#1A1A1A]" />
              <p className="uppercase text-[11px] tracking-[0.2em] font-bold text-[#7B7B7B]">
                Guía de Playas (Radio 45 min desde Perre)
              </p>
            </div>

            <p className="font-sans text-sm md:text-base text-[#1A1A1A]/80 max-w-2xl leading-relaxed font-light">
              Planifica tu verano ideal con mascotas en el norte luso. Un itinerario balanceado de 9 días, previsión climática constante y el mapa costero detallado con base en <strong>Perre (Viana do Castelo)</strong>.
            </p>
          </div>

          {/* Social/Actions */}
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-[10px] font-sans font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-opacity-90 py-3 px-5 rounded-none transition-all shadow-xs cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartir Guía
            </button>
            <a
              href="mailto:?subject=Guia perruna norte portugal"
              className="flex items-center gap-2 text-[10px] font-sans font-bold uppercase tracking-wider bg-[#FAF9F6] text-[#1A1A1A] hover:bg-slate-100 border border-[#1A1A1A]/25 py-3 px-5 rounded-none transition-all"
            >
              <Mail className="w-3.5 h-3.5" />
              Enviar por correo
            </a>
          </div>
        </header>

        {/* SECTION 1: Summary Intro & Weather & Packing */}
        <section id="welcome-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
          {/* Welcome Editorial Card (Col: 4) */}
          <div className="lg:col-span-4 bg-[#E2E0D8]/40 border border-[#1A1A1A]/10 rounded-none p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="space-y-6 relative z-10">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#7B7B7B] font-mono">
                La Base Editorial
              </span>
              <h2 className="font-serif italic text-3xl text-[#1A1A1A] leading-tight">
                El refugio verde de Perre
              </h2>
              <p className="text-xs text-[#1A1A1A]/80 font-sans leading-relaxed">
                Situado pacíficamente entre las lomas y valles cargados de viñedos de Viana do Castelo, <strong>Perre</strong> es el nexo estratégico ideal. 
              </p>
              <p className="text-xs text-[#1A1A1A]/80 font-sans leading-relaxed">
                Su clima templado nos permite sumergirnos en la frescura del mar por las mañanas y descansar en la húmeda y arbolada tranquilidad de las colinas fluviales por las tardes. Una alternativa libre de aglomeraciones con acceso inmediato a los tesoros del Miño y el Lima.
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs font-sans text-[#1A1A1A]/80 relative z-10">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-4 h-4 text-[#1A1A1A]" />
                Viana do Castelo, Portugal
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider font-bold">
                Núcleo Central
              </span>
            </div>
          </div>

          {/* Weather Details Card (Col: 4) */}
          <div className="lg:col-span-4 bg-white border border-[#1A1A1A]/10 p-1">
            <WeatherWidget weather={WEATHER_DATA} />
          </div>

          {/* Packing Checklist Card (Col: 4) */}
          <div className="lg:col-span-4 bg-white border border-[#1A1A1A]/10 p-1">
            <PetChecklist />
          </div>
        </section>

        {/* SECTION 2: Map & Spatial context */}
        <section id="map-explore-section" className="scroll-mt-6 border-y border-[#1A1A1A]/10 py-12">
          <InteractiveCoastalMap
            beaches={BEACH_LIST}
            selectedBeachId={selectedBeachId}
            onSelectBeach={setSelectedBeachId}
          />
        </section>

        {/* SECTION 3: Itinerary Planner */}
        <section id="itinerary-section">
          <ItineraryPlanner
            days={ITINERARY_DAYS}
            beaches={BEACH_LIST}
            onSelectBeach={handleSelectBeach}
          />
        </section>

        {/* SECTION 4: Interactive Directory */}
        <section id="directory-section">
          <BeachDirectory
            beaches={BEACH_LIST}
            selectedBeachId={selectedBeachId}
            onSelectBeach={setSelectedBeachId}
          />
        </section>

        {/* Editorial Footer */}
        <footer className="border-t border-[#1A1A1A]/10 pt-10 pb-16 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-[#7B7B7B] uppercase tracking-wider font-sans">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1A1A1A]">
              Guía de Viaje con Perros — Norte de Portugal © 2026
            </span>
          </div>
          <div className="flex gap-4">
            <span className="italic normal-case text-xs">
              Creado con cuidado para la comunidad pet-friendly • Perre, Viana do Castelo
            </span>
          </div>
        </footer>

      </div>
    </div>
  );
}
