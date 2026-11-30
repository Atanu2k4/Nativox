"use client";

import { useEffect, useMemo, useRef } from "react";

interface WaveformConfig {
  id: string;
  width: number;
  height: number;
  step: number;
  strokeWidth: number;
  baseY: number;
  minAmplitude: number;
  maxAmplitude: number;
}

const DESKTOP_CONFIG: WaveformConfig = {
  id: "wave-desktop",
  width: 1440,
  height: 360,
  step: 16,
  strokeWidth: 7,
  baseY: 305,
  minAmplitude: 18,
  maxAmplitude: 250,
};

const MOBILE_CONFIG: WaveformConfig = {
  id: "wave-mobile",
  width: 390,
  height: 180,
  step: 10,
  strokeWidth: 5,
  baseY: 155,
  minAmplitude: 10,
  maxAmplitude: 128,
};

function getXValues(width: number, step: number): number[] {
  const count = Math.floor(width / step) + 1;
  return Array.from({ length: count }, (_, i) => i * step);
}

/**
 * Computes the y1 coordinate for bar `u` (normalized 0..1) at time `t` (seconds).
 * Combines a bell-shaped spatial envelope with multi-harmonic syllable cadence
 * so the waveform fluctuates organically like natural human speech.
 */
function computeBarY(u: number, t: number, cfg: WaveformConfig): number {
  // Spatial envelope: strongest in the center, tapering toward edges
  const centered = (u - 0.5) * 2; // -1..1
  const bell = Math.exp(-centered * centered * 3.1);
  const edgeTaper = Math.sin(Math.PI * u);

  // Speech-like phrase/syllable cadence (incommensurate frequencies create natural bursts & pauses)
  const phraseEnvelope =
    0.58 +
    0.24 * Math.sin(t * 1.45) +
    0.18 * Math.sin(t * 2.35 + 1.1) +
    0.12 * Math.cos(t * 0.75 + 0.4);

  // Multi-harmonic wave components along the horizontal axis
  const syllableWave =
    0.52 * Math.sin(u * 15.0 - t * 4.2) +
    0.28 * Math.sin(u * 27.0 + t * 5.7) +
    0.2 * Math.cos(u * 41.0 - t * 7.1);

  // Secondary slower swell for breathing/intonation
  const intonation = 0.5 + 0.5 * Math.sin(u * Math.PI * 3.0 + t * 2.1);

  // Combine into a smooth 0..1 activity factor
  const speechActivity = Math.max(
    0.15,
    Math.min(1.15, phraseEnvelope * (0.68 + 0.32 * syllableWave) * (0.85 + 0.2 * intonation)),
  );

  const amplitude =
    cfg.minAmplitude * edgeTaper +
    (cfg.maxAmplitude * bell + cfg.minAmplitude * 1.6 * edgeTaper) * speechActivity;

  const y = cfg.baseY - amplitude;
  return Math.max(12, Math.min(cfg.height - 6, y));
}

/**
 * Builds a smooth cubic Bezier path string passing through (xs[i], ys[i]).
 */
function buildSmoothPath(xs: number[], ys: number[]): string {
  if (xs.length === 0) return "";
  let d = `M ${xs[0].toFixed(1)} ${ys[0].toFixed(1)}`;
  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[i];
    const y0 = ys[i];
    const x1 = xs[i + 1];
    const y1 = ys[i + 1];
    const dx = (x1 - x0) / 3;

    const prevY = i > 0 ? ys[i - 1] : y0;
    const nextY = i < xs.length - 2 ? ys[i + 2] : y1;

    const cp1y = y0 + (y1 - prevY) / 6;
    const cp2y = y1 - (nextY - y0) / 6;

    d += ` C ${(x0 + dx).toFixed(1)} ${cp1y.toFixed(1)} ${(x1 - dx).toFixed(1)} ${cp2y.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

interface WaveformSvgProps {
  config: WaveformConfig;
  className: string;
}

function WaveformSvg({ config, className }: WaveformSvgProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement | null>(null);

  const xs = useMemo(() => getXValues(config.width, config.step), [config.width, config.step]);
  const initialYs = useMemo(
    () => xs.map((_, i) => computeBarY(i / (xs.length - 1), 0, config)),
    [xs, config],
  );
  const initialPath = useMemo(() => buildSmoothPath(xs, initialYs), [xs, initialYs]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    observer.observe(svgEl);

    const ys = new Array<number>(xs.length);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);

      if (
        !isVisible ||
        document.visibilityState === "hidden" ||
        svgEl.getBoundingClientRect().width === 0
      ) {
        return;
      }

      const t = (now - startTime) / 1000;
      for (let i = 0; i < xs.length; i++) {
        const y = computeBarY(i / (xs.length - 1), t, config);
        ys[i] = y;
        const line = lineRefs.current[i];
        if (line) {
          line.setAttribute("y1", y.toFixed(1));
        }
      }

      if (pathRef.current) {
        pathRef.current.setAttribute("d", buildSmoothPath(xs, ys));
      }
    };

    rafId = requestAnimationFrame(tick);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [config, xs]);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${config.width} ${config.height}`}
      preserveAspectRatio="none"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient
          id={config.id}
          x1="0"
          y1="0"
          x2={config.width}
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#172554" stopOpacity="0.65" />
          <stop offset="0.18" stopColor="#172554" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#6184D8" stopOpacity="1" />
          <stop offset="0.82" stopColor="#172554" stopOpacity="0.75" />
          <stop offset="1" stopColor="#172554" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${config.id})`} strokeWidth={config.strokeWidth} strokeLinecap="round">
        {xs.map((x, i) => (
          <line
            key={x}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            x1={x}
            y1={initialYs[i].toFixed(1)}
            x2={x}
            y2={config.height}
          />
        ))}
      </g>
      <path
        ref={pathRef}
        d={initialPath}
        stroke={`url(#${config.id})`}
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroWaveform() {
  return (
    <div
      className="pointer-events-none relative left-1/2 mt-6 w-screen -translate-x-1/2 sm:mt-8"
      aria-hidden="true"
    >
      <WaveformSvg
        config={DESKTOP_CONFIG}
        className="hidden h-[270px] w-full sm:block lg:h-[370px]"
      />
      <WaveformSvg
        config={MOBILE_CONFIG}
        className="block h-[210px] w-full sm:hidden"
      />
    </div>
  );
}
