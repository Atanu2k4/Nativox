"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ScanFace } from "lucide-react";

interface SyncLanguage {
  id: string;
  label: string;
  words: string[];
}

const SYNC_LANGUAGES: SyncLanguage[] = [
  {
    id: "hi",
    label: "Hindi",
    words: ["नमस्ते", "!", "NatiVox", "में", "आपका", "स्वागत", "है"],
  },
  {
    id: "bn",
    label: "Bengali",
    words: ["হ্যালো", "!", "NatiVox-এ", "স্বাগতম"],
  },
];

const LIP_CURVE = [0.25, 0.65, 0.9, 0.55, 0.3, 0.8, 0.95, 0.5, 0.7, 0.35, 0.85, 0.4];

export function SyncDemo({ eyebrow }: { eyebrow: string }) {
  const [langId, setLangId] = useState<string>("hi");
  const [progress, setProgress] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const activeLang =
    SYNC_LANGUAGES.find((l) => l.id === langId) ?? SYNC_LANGUAGES[0];

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleChange);
    return () => motionQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 1 ? 0 : +(prev + 0.025).toFixed(3)));
    }, 90);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  const activeWordIndex = Math.min(
    activeLang.words.length - 1,
    Math.floor(progress * activeLang.words.length),
  );

  // Mouth openness driven by progress along the lip curve
  const curveIdx = Math.floor(progress * (LIP_CURVE.length - 1));
  const mouthOpen = reducedMotion ? 0.55 : LIP_CURVE[curveIdx] ?? 0.4;

  // Audio block starts slightly offset then snaps into alignment
  const isAligning = !reducedMotion && progress < 0.22;
  const audioOffsetPct = isAligning ? (0.22 - progress) * 28 : 0;

  return (
    <div className="flex h-full w-full flex-col justify-between gap-2.5 rounded-[20px] border border-navy/[0.06] bg-paper/85 p-4 sm:gap-3 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-sub text-[11px] font-semibold tracking-[0.14em] text-navy/60 sm:text-xs">
          {eyebrow}
        </span>
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Synchronized language"
        >
          {SYNC_LANGUAGES.map((lang) => {
            const isSelected = lang.id === langId;
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => {
                  setLangId(lang.id);
                  if (!reducedMotion) setProgress(0);
                }}
                aria-pressed={isSelected}
                className={`rounded-full px-2 py-0.5 font-sub text-[11px] font-semibold transition-colors duration-150 ${
                  isSelected
                    ? "bg-accent text-paper shadow-sm"
                    : "bg-navy/[0.05] text-navy/70 hover:bg-navy/[0.1] hover:text-ink"
                }`}
              >
                {lang.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2.5">
        <div className="flex items-center gap-3 rounded-xl border border-navy/[0.08] bg-panel/60 px-3.5 py-2.5">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-paper">
            <ScanFace aria-hidden="true" className="h-5 w-5 text-navy/45" />
            <span
              aria-hidden="true"
              className="absolute bottom-2 h-1.5 w-3.5 rounded-full bg-accent transition-transform duration-100"
              style={{ transform: `scaleY(${0.4 + mouthOpen * 1.1})` }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-sub text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/55">
                Synced Dialogue · {activeLang.label}
              </span>
              <span className="font-mono text-[10px] text-navy/50">
                00:0{(progress * 4.2).toFixed(1)}s
              </span>
            </div>
            <p className="truncate text-xs font-medium text-ink sm:text-[13px]">
              {activeLang.words.map((word, idx) => (
                <span
                  key={`${langId}-${idx}`}
                  className={`transition-colors duration-150 ${
                    idx === activeWordIndex
                      ? "font-semibold text-accent"
                      : idx < activeWordIndex
                        ? "text-ink"
                        : "text-navy/40"
                  }`}
                >
                  {word}
                  {idx < activeLang.words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="relative rounded-xl border border-accent/25 bg-accent/[0.05] px-3.5 py-2.5">
          <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em]">
            <span className="font-sub text-navy/60">Lip &amp; Speech Timeline</span>
            <span className="flex items-center gap-1 font-sub text-accent">
              <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
              {isAligning ? "Aligning…" : "Lip-Sync Locked"}
            </span>
          </div>

          <div className="relative space-y-1.5">
            <div className="flex h-3 items-center gap-1 rounded-md bg-navy/[0.06] px-1">
              {LIP_CURVE.map((val, i) => (
                <span
                  key={i}
                  className="h-1.5 flex-1 rounded-full bg-navy/35"
                  style={{ opacity: 0.35 + val * 0.6 }}
                />
              ))}
            </div>

            <div
              className="flex h-3 items-center gap-1 rounded-md bg-accent/20 px-1 transition-transform duration-150"
              style={{ transform: `translateX(${audioOffsetPct}%)` }}
            >
              {LIP_CURVE.map((val, i) => (
                <span
                  key={i}
                  className="h-1.5 flex-1 rounded-full bg-accent"
                  style={{ opacity: 0.4 + val * 0.6 }}
                />
              ))}
            </div>

            {!reducedMotion && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 -top-0.5 w-[2px] rounded-full bg-ink/70"
                style={{ left: `${Math.round(progress * 96 + 2)}%` }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
