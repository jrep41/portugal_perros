/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AIEntity } from '../types';
import { LABS } from '../data';
import { X, Copy, Check, ExternalLink, Terminal, BookOpen } from 'lucide-react';

interface InstructionDialogProps {
  entity: AIEntity | null;
  onClose: () => void;
  onOpenPlaybook: (playbookId: string) => void;
  onAnnounce: (msg: string) => void;
}

export default function InstructionDialog({
  entity,
  onClose,
  onOpenPlaybook,
  onAnnounce,
}: InstructionDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (entity) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [entity]);

  // Fallback light-dismiss for browsers without native `closedby="any"` (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onAnnounce('Comando copiado al portapapeles.');
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      onAnnounce('No se pudo copiar automáticamente.');
    }
  };

  const lab = entity ? LABS[entity.lab] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="instruction-dialog-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-full overflow-y-auto"
    >
      {entity && lab && (
        <div className="p-6 md:p-8 space-y-6 bg-[var(--bg-surface)] text-[var(--fg-primary)]">
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: lab.color }}
                >
                  {lab.name}
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wider bg-[var(--bg-subtle)] border border-[var(--border-subtle)] px-2 py-0.5 text-[var(--fg-primary)] font-bold">
                  {entity.licenseOrTier}
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wider bg-[var(--bg-subtle)] border border-[var(--border-subtle)] px-2 py-0.5 text-[var(--fg-secondary)]">
                  {entity.contextWindow}
                </span>
              </div>

              <h1
                id="instruction-dialog-title"
                className="font-serif italic text-3xl text-[var(--fg-primary)] leading-tight"
              >
                {entity.name}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                aria-label="Cerrar instrucciones"
                className="p-2 bg-[var(--bg-subtle)] border border-[var(--border-strong)] hover:bg-[var(--accent-primary)] hover:text-white hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Summary */}
          <p className="text-xs md:text-sm text-[var(--fg-secondary)] leading-relaxed font-sans">
            {entity.summary}
          </p>

          {/* Quick-Start Command Box */}
          <div className="bg-[var(--bg-code)] text-slate-100 p-4 border border-[var(--border-strong)]/40">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[9px] font-mono uppercase tracking-[0.15em] text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                Inicio Rápido (Terminal)
              </span>
              <button
                type="button"
                onClick={() => handleCopy(entity.quickStartCommand, 'quickstart')}
                className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedKey === 'quickstart' ? (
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
              aria-label={`Comando de inicio rápido para ${entity.name}`}
              tabIndex={0}
              className="overflow-x-auto text-xs font-mono text-[var(--fg-code)] leading-relaxed py-1"
            >
              <code>{entity.quickStartCommand}</code>
            </pre>
          </div>

          {/* Ordered Step-by-Step Instructions */}
          <div>
            <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[var(--fg-secondary)] mb-3">
              Instrucciones paso a paso
            </h2>
            <ol className="space-y-3">
              {entity.usageSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-4 space-y-2"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 shrink-0 bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-mono text-[11px] font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-sans font-bold text-[var(--fg-primary)]">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[var(--fg-secondary)] font-sans leading-relaxed mt-1">
                        {step.detail}
                      </p>
                      {step.command && (
                        <div className="mt-2.5 bg-[var(--bg-code)] border border-[var(--border-subtle)] p-2.5 flex items-start justify-between gap-2">
                          <pre
                            role="region"
                            aria-label={`Comando paso ${idx + 1}`}
                            tabIndex={0}
                            className="overflow-x-auto text-[11px] font-mono text-[var(--fg-code)] flex-1"
                          >
                            <code>{step.command}</code>
                          </pre>
                          <button
                            type="button"
                            onClick={() => handleCopy(step.command!, `step-${idx}`)}
                            aria-label={`Copiar comando del paso ${idx + 1}`}
                            className="shrink-0 p-1.5 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                          >
                            {copiedKey === `step-${idx}` ? (
                              <Check className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <a
              href={entity.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)] underline underline-offset-4 hover:opacity-80"
            >
              Documentación Oficial
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap gap-2">
              {entity.playbookId && (
                <button
                  type="button"
                  onClick={() => {
                    const pid = entity.playbookId!;
                    onClose();
                    onOpenPlaybook(pid);
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-wider bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] px-4 py-2.5 hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Ir a Guía Interactiva
                </button>
              )}
              <form method="dialog">
                <button
                  type="submit"
                  value="close"
                  className="text-[10px] font-sans font-bold uppercase tracking-wider bg-[var(--bg-subtle)] text-[var(--fg-primary)] border border-[var(--border-strong)] px-4 py-2.5 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
