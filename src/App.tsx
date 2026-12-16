/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AI_ENTITIES, LABS, LAB_COST_PROFILES, TOOL_PLAYBOOKS } from './data';
import { AIEntity, LabId } from './types';
import CostBenchmarkWidget from './components/CostBenchmarkWidget';
import AgentSetupChecklist from './components/AgentSetupChecklist';
import InteractiveEcosystemMap from './components/InteractiveEcosystemMap';
import ToolPlaybook from './components/ToolPlaybook';
import CatalogDirectory from './components/CatalogDirectory';
import InstructionDialog from './components/InstructionDialog';
import { Share2, Terminal, Layers, Sun, Moon } from 'lucide-react';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('atlas-ia-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>('claude-code');
  const [activePlaybookId, setActivePlaybookId] = useState<string>(TOOL_PLAYBOOKS[0].id);
  const [dialogEntity, setDialogEntity] = useState<AIEntity | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('atlas-ia-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const announce = (msg: string) => {
    setStatusMessage('');
    window.setTimeout(() => setStatusMessage(msg), 20);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      announce(`Tema cambiado a modo ${next === 'dark' ? 'oscuro' : 'claro'}.`);
      return next;
    });
  };

  const handleSelectEntityOnMap = (id: string | null) => {
    setSelectedEntityId(id);
    if (id) {
      const mapElement = document.getElementById('map-explore-section');
      if (mapElement) {
        mapElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleOpenPlaybook = (playbookId: string) => {
    setActivePlaybookId(playbookId);
    const playbookEl = document.getElementById('playbook-section');
    if (playbookEl) {
      playbookEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Atlas IA 2026 — Anthropic, OpenAI, DeepMind y DeepSeek',
      text: 'Guía interactiva de modelos frontera, agentes autónomos e instrucciones paso a paso para herramientas públicas de IA.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User dismissed native share sheet
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        announce('Enlace del Atlas IA copiado al portapapeles.');
      } catch {
        announce('No se pudo copiar el enlace.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)] font-sans flex flex-col">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--accent-primary)] focus:text-[var(--accent-primary-fg)] focus:px-4 focus:py-2 focus:text-xs focus:font-mono focus:uppercase focus:tracking-wider"
      >
        Saltar al contenido principal
      </a>

      {/* Centralized Live Region for copy/share/theme notifications */}
      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      {/* Top Editorial Navigation */}
      <nav
        aria-label="Navegación principal"
        className="flex justify-between items-center px-6 md:px-12 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm sticky top-0 z-20"
      >
        <span className="text-[10px] tracking-[0.2em] font-bold uppercase flex items-center gap-2 text-[var(--fg-primary)]">
          <span
            className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)]"
            aria-hidden="true"
          />
          Atlas Frontera IA / Dic 2026
        </span>

        <ul className="hidden md:flex gap-8 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--fg-secondary)]">
          <li>
            <a
              href="#overview-section"
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              Portada
            </a>
          </li>
          <li>
            <a
              href="#map-explore-section"
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              Mapa IA
            </a>
          </li>
          <li>
            <a
              href="#playbook-section"
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              Guías Públicas
            </a>
          </li>
          <li>
            <a
              href="#directory-section"
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              Catálogo
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1.5 bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-[var(--fg-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                Claro
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                Oscuro
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="text-[10px] tracking-[0.2em] font-bold uppercase text-[var(--accent-primary)] underline underline-offset-4 cursor-pointer hover:opacity-80 bg-transparent border-0"
          >
            Compartir
          </button>
        </div>
      </nav>

      {/* Main Editorial Container */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-10 space-y-12 flex-1">
        {/* Header Section */}
        <header className="border-b border-[var(--border-subtle)] pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent-soft-fg)] bg-[var(--accent-soft)] border border-[var(--accent-primary)]/20 px-3 py-1 font-semibold">
                PÓRTICO TÉCNICO • ANTHROPIC · OPENAI · DEEPMIND · DEEPSEEK
              </span>
            </div>

            <h1
              id="main-content"
              tabIndex={-1}
              className="font-serif leading-[0.95] tracking-tight text-5xl sm:text-7xl md:text-8xl text-[var(--fg-primary)] font-light"
            >
              Modelos y <br />{' '}
              <span className="italic font-normal text-[var(--accent-primary)]">Agentes IA.</span>
            </h1>

            <div className="flex items-center gap-4 py-2">
              <div className="h-[2px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
              <p className="uppercase text-[11px] tracking-[0.2em] font-bold text-[var(--fg-secondary)]">
                Ecosistema 2026 &amp; Manual de Herramientas de Dominio Público
              </p>
            </div>

            <p className="font-sans text-sm md:text-base text-[var(--fg-secondary)] max-w-2xl leading-relaxed">
              Explora la nueva generación de modelos de razonamiento, agentes autónomos y herramientas abiertas de{' '}
              <strong className="text-[var(--fg-primary)]">Anthropic</strong>,{' '}
              <strong className="text-[var(--fg-primary)]">OpenAI</strong>,{' '}
              <strong className="text-[var(--fg-primary)]">Google DeepMind</strong> y{' '}
              <strong className="text-[var(--fg-primary)]">DeepSeek</strong>. Compara tarifas reales por millón de tokens, navega su cartografía y copia instrucciones listas para ejecutar cada CLI, SDK o peso abierto.
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#playbook-section"
              className="flex items-center gap-2 text-[10px] font-sans font-bold uppercase tracking-wider bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] py-3 px-5 rounded-none transition-colors shadow-xs"
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              Guías de Herramientas
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 text-[10px] font-sans font-bold uppercase tracking-wider bg-[var(--bg-surface)] text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-strong)] py-3 px-5 rounded-none transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              Compartir Atlas
            </button>
          </div>
        </header>

        <main className="space-y-12">
          {/* SECTION 1: Editorial Intro, API Cost Estimator & Setup Checklist */}
          <section
            id="overview-section"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2"
          >
            {/* Deep Midnight Editorial Overview Card (Col: 4) */}
            <div className="lg:col-span-4 bg-[var(--bg-hero-card)] text-[var(--fg-hero-primary)] border border-[var(--accent-primary)]/30 rounded-none p-8 flex flex-col justify-between relative overflow-hidden shadow-xs">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[var(--accent-primary)]/20 blur-3xl pointer-events-none"
              />
              <div className="space-y-5 relative z-10">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-indigo-300 font-mono">
                  Panorama Editorial 2026
                </span>
                <h2 className="font-serif italic text-3xl text-[var(--fg-hero-primary)] leading-tight">
                  Del chat a los agentes interoperables
                </h2>
                <p className="text-xs text-[var(--fg-hero-muted)] font-sans leading-relaxed">
                  Los cuatro laboratorios de frontera convergen en contextos de{' '}
                  <strong className="text-white">1 millón de tokens</strong>, razonamiento ajustable y ecosistemas basados en agentes de terminal y nube conectados mediante estándares abiertos como{' '}
                  <strong className="text-teal-300">MCP</strong> y{' '}
                  <strong className="text-teal-300">A2A</strong>.
                </p>

                {/* 4 Lab Pillars Summary */}
                <ul className="space-y-2.5 pt-3 border-t border-white/15">
                  {(Object.keys(LABS) as LabId[]).map((labId) => {
                    const lab = LABS[labId];
                    return (
                      <li
                        key={labId}
                        className="text-[11px] font-sans leading-snug flex items-start gap-2.5"
                      >
                        <span
                          className="w-2.5 h-2.5 mt-0.5 shrink-0 ring-1 ring-white/25"
                          style={{ backgroundColor: lab.color }}
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="text-white">{lab.name}:</strong>{' '}
                          <span className="text-[var(--fg-hero-muted)]">{lab.tagline}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-6 mt-8 border-t border-white/15 flex items-center justify-between text-xs font-sans text-[var(--fg-hero-muted)] relative z-10">
                <span className="flex items-center gap-1.5 font-medium text-white">
                  <Layers className="w-4 h-4 text-teal-300" aria-hidden="true" />
                  16 fichas · 10 guías públicas
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-indigo-300">
                  MCP + A2A
                </span>
              </div>
            </div>

            {/* Interactive API Cost & Context Estimator (Col: 4) */}
            <div className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-1 shadow-xs">
              <CostBenchmarkWidget profiles={LAB_COST_PROFILES} />
            </div>

            {/* Interactive Agent Readiness Checklist (Col: 4) */}
            <div className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-1 shadow-xs">
              <AgentSetupChecklist />
            </div>
          </section>

          {/* SECTION 2: Interactive Ecosystem Constellation Map */}
          <section
            id="map-explore-section"
            className="scroll-mt-20 border-y border-[var(--border-subtle)] py-12"
          >
            <InteractiveEcosystemMap
              entities={AI_ENTITIES}
              selectedEntityId={selectedEntityId}
              onSelectEntity={setSelectedEntityId}
              onOpenInstructions={setDialogEntity}
              onAnnounce={announce}
            />
          </section>

          {/* SECTION 3: Step-by-Step Public Tools Playbook */}
          <section id="playbook-section" className="scroll-mt-20">
            <ToolPlaybook
              playbooks={TOOL_PLAYBOOKS}
              entities={AI_ENTITIES}
              activePlaybookId={activePlaybookId}
              onChangePlaybook={setActivePlaybookId}
              onSelectEntityOnMap={handleSelectEntityOnMap}
              onAnnounce={announce}
            />
          </section>

          {/* SECTION 4: Full Filterable Catalog */}
          <section id="directory-section" className="scroll-mt-20">
            <CatalogDirectory
              entities={AI_ENTITIES}
              selectedEntityId={selectedEntityId}
              onSelectEntityOnMap={handleSelectEntityOnMap}
              onOpenInstructions={setDialogEntity}
            />
          </section>
        </main>

        {/* Editorial Footer */}
        <footer className="border-t border-[var(--border-subtle)] pt-10 pb-16 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-[var(--fg-secondary)] uppercase tracking-wider font-sans">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[var(--fg-primary)]">
              Atlas de Modelos y Agentes IA — Edición 2026
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-[10px] font-mono">
            {(Object.keys(LABS) as LabId[]).map((labId) => (
              <a
                key={labId}
                href={LABS[labId].docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-primary)] underline underline-offset-4 transition-colors"
              >
                {LABS[labId].shortName} Docs
              </a>
            ))}
          </div>
        </footer>
      </div>

      {/* Native <dialog> Modal for Complete Tool Instructions */}
      <InstructionDialog
        entity={dialogEntity}
        onClose={() => setDialogEntity(null)}
        onOpenPlaybook={handleOpenPlaybook}
        onAnnounce={announce}
      />
    </div>
  );
}
