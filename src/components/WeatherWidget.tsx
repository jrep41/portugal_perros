/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { WeatherData } from '../types';
import { Sun, Wind, Droplets, Thermometer, ShieldAlert, Sparkles } from 'lucide-react';

interface WeatherWidgetProps {
  weather: WeatherData;
}

export default function WeatherWidget({ weather }: WeatherWidgetProps) {
  const [scale, setScale] = useState<'C' | 'F'>('C');
  const [dogWeight, setDogWeight] = useState<'small' | 'large'>('small');

  const convertTemp = (temp: number) => {
    if (scale === 'F') {
      return Math.round((temp * 9) / 5 + 32);
    }
    return temp;
  };

  const calculateComfortIndex = () => {
    const windCoolingFactor = 2;
    const feltTemp = weather.tempMax - windCoolingFactor;
    
    if (feltTemp < 18) return { label: 'Muy Fresco ❄️', desc: 'Cómodo para correr, pero cuidado con las brisas frías al salir del agua.', style: 'bg-[#FAF9F6] border-[#1A1A1A]/20 text-[#1A1A1A]' };
    if (feltTemp <= 24) return { label: 'Óptimo Clima Canino 🐕✨', desc: 'Ideal para caminatas activas al aire libre. La brisa marina evita sofocos.', style: 'bg-[#FAF9F6] border-[#1A1A1A]/20 text-[#1A1A1A]' };
    return { label: 'Cálido Moderado ☀️', desc: 'Es recomendable caminar por la sombra y llevar abundante agua para hidratar.', style: 'bg-[#FAF9F6] border-[#1A1A1A]/20 text-[#1A1A1A]' };
  };

  const comfort = calculateComfortIndex();

  return (
    <div className="bg-white rounded-none border border-[#1A1A1A]/10 p-6 flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FAF9F6] flex items-center justify-center text-[#1A1A1A] border border-[#1A1A1A]/10">
              <Sun className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h3 className="font-serif italic text-xl text-[#1A1A1A]">
                Julio en el Atlántico
              </h3>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#7B7B7B]">
                Previsión Estival Lusa
              </p>
            </div>
          </div>
          {/* Temperature scale toggle */}
          <button
            onClick={() => setScale((prev) => (prev === 'C' ? 'F' : 'C'))}
            className="text-[10px] uppercase font-mono tracking-wider bg-white border border-[#1A1A1A]/25 hover:bg-slate-50 transition-colors px-2.5 py-1 rounded-none text-[#1A1A1A] font-bold cursor-pointer"
          >
            °{scale}
          </button>
        </div>

        {/* Temperature layout */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Max Temp */}
          <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-4 flex flex-col justify-between relative overflow-hidden">
            <span className="text-[9px] uppercase font-bold text-[#7B7B7B] tracking-[0.15em] mb-1 block">
              Temp. Máxima
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-serif font-light text-[#1A1A1A]">
                {convertTemp(weather.tempMax)}
              </span>
              <span className="text-sm font-sans font-medium text-[#7B7B7B]">
                °{scale}
              </span>
            </div>
            <p className="text-[10px] font-sans text-[#7B7B7B] mt-1 lg:h-8">
              Agradable para caminatas costeras.
            </p>
          </div>

          {/* Min Temp */}
          <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-4 flex flex-col justify-between relative overflow-hidden">
            <span className="text-[9px] uppercase font-bold text-[#7B7B7B] tracking-[0.15em] mb-1 block">
              Temp. Mínima
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-serif font-light text-[#1A1A1A]">
                {convertTemp(weather.tempMin)}
              </span>
              <span className="text-sm font-sans font-medium text-[#7B7B7B]">
                °{scale}
              </span>
            </div>
            <p className="text-[10px] font-sans text-[#7B7B7B] mt-1 lg:h-8">
              Noches frescas, ideal para descanso.
            </p>
          </div>
        </div>

        {/* Weather parameters */}
        <div className="space-y-3 mb-6 bg-[#FAF9F6]/50 rounded-none border border-[#1A1A1A]/10 p-4">
          <div className="flex items-center justify-between text-xs font-sans text-[#1A1A1A]/80">
            <span className="flex items-center gap-1.5 text-[#7B7B7B]">
              <Wind className="w-4 h-4 text-[#1A1A1A]" />
              Brisa y Viento:
            </span>
            <span className="font-mono text-xs font-bold text-[#1A1A1A]">{weather.windSpeed}</span>
          </div>
          <div className="flex items-center justify-between text-xs font-sans text-[#1A1A1A]/80 border-t border-[#1A1A1A]/5 pt-25">
            <span className="flex items-center gap-1.5 text-[#7B7B7B]">
              <Droplets className="w-4 h-4 text-[#1A1A1A]" />
              Humedad Promedio:
            </span>
            <span className="font-mono text-xs font-bold text-[#1A1A1A]">{weather.humidity}</span>
          </div>
        </div>

        {/* Dynamic comfort calculator */}
        <div className="bg-[#FAF9F6] border border-[#1A1A1A]/10 rounded-none p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[9px] font-bold text-[#7B7B7B] uppercase tracking-[0.15em] font-sans">
              Calculadora De Confort Térmico
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setDogWeight('small')}
                className={`text-[8px] font-mono uppercase tracking-wider py-0.5 px-2 rounded-none border cursor-pointer ${
                  dogWeight === 'small'
                    ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold'
                    : 'bg-white border-[#1A1A1A]/20 text-[#7B7B7B]'
                }`}
              >
                ≤ 12kg
              </button>
              <button
                onClick={() => setDogWeight('large')}
                className={`text-[8px] font-mono uppercase tracking-wider py-0.5 px-2 rounded-none border cursor-pointer ${
                  dogWeight === 'large'
                    ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold'
                    : 'bg-white border-[#1A1A1A]/20 text-[#7B7B7B]'
                }`}
              >
                &gt; 12kg
              </button>
            </div>
          </div>

          <div className={`p-3 rounded-none border text-xs leading-relaxed ${comfort.style}`}>
            <div className="flex items-center gap-1.5 font-bold font-serif text-[#1A1A1A]">
              <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
              {comfort.label}
            </div>
            <p className="mt-1 font-sans text-[11px] text-[#1A1A1A]/80">
              {comfort.desc}{' '}
              {dogWeight === 'large' &&
                'Los caninos medianos/grandes disipan el calor más lentamente, por lo que las brisas constantes atlánticas serán su remanso favorito.'}
            </p>
          </div>
        </div>
      </div>

      {/* Warnings & Suggestions */}
      <div className="bg-[#FAF9F6] rounded-none border border-[#1A1A1A]/10 p-4">
        <div className="flex items-center gap-2 mb-2 text-[#1A1A1A]">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <h4 className="font-sans font-bold text-[9px] uppercase tracking-[0.15em] text-[#1A1A1A]">
            Recomendación de Exposición
          </h4>
        </div>
        <p className="text-[11px] text-[#1A1A1A]/85 font-sans leading-relaxed">
          Evita la exposición prolongada en las horas centrales del día (<strong>12:00 a 16:00</strong>). Viste a capas en los paseos matinales debido a la brisa fresca de la ría del norte.
        </p>
      </div>
    </div>
  );
}
