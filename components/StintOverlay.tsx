"use client";

import { StintId } from "@/lib/stints";

export default function StintOverlay({ stint, color }: { stint: StintId; color: string }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <svg width="100%" height="100%" className="absolute inset-0">
        <defs>
          <style>{STINT_CSS}</style>
        </defs>
        {renderStint(stint, color)}
      </svg>
    </div>
  );
}

function renderStint(stint: StintId, color: string) {
  switch (stint) {
    case "floating_dots":
      return (
        <g fill={color} opacity={0.5}>
          {Array.from({ length: 14 }).map((_, i) => (
            <circle
              key={i}
              cx={`${(i * 37) % 100}%`}
              cy={`${(i * 53) % 100}%`}
              r={3 + (i % 4)}
              className="oryx-float"
              style={{ animationDelay: `${i * 0.4}s`, animationDuration: `${6 + (i % 5)}s` }}
            />
          ))}
        </g>
      );
    case "bubble_constant":
      return (
        <g fill="none" stroke={color} strokeWidth={2} opacity={0.5}>
          {Array.from({ length: 10 }).map((_, i) => (
            <circle
              key={i}
              cx={`${(i * 41) % 100}%`}
              cy="110%"
              r={10 + (i % 5) * 4}
              className="oryx-rise"
              style={{ animationDelay: `${i * 0.9}s`, animationDuration: `${9 + (i % 4)}s` }}
            />
          ))}
        </g>
      );
    case "diamond_rotate":
      return (
        <g fill="none" stroke={color} strokeWidth={2} opacity={0.55}>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x={`${(i * 29) % 90}%`}
              y={`${(i * 61) % 90}%`}
              width={26}
              height={26}
              className="oryx-spin"
              style={{
                transformOrigin: "center",
                animationDelay: `${i * 0.6}s`,
                animationDuration: `${10 + (i % 6)}s`,
              }}
            />
          ))}
        </g>
      );
    case "cascading_blocks":
      return (
        <g fill={color} opacity={0.5}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={`${(i * 31) % 95}%`}
              y="-10%"
              width={16}
              height={16}
              className="oryx-fall"
              style={{ animationDelay: `${i * 0.5}s`, animationDuration: `${7 + (i % 5)}s` }}
            />
          ))}
        </g>
      );
    case "orbiting_rings":
      return (
        <g fill="none" stroke={color} strokeWidth={1.5} opacity={0.45}>
          <circle cx="50%" cy="50%" r={120} className="oryx-orbit-slow" style={{ transformOrigin: "50% 50%" }} />
          <circle cx="50%" cy="50%" r={90} className="oryx-orbit-rev" style={{ transformOrigin: "50% 50%" }} />
          <circle cx="50%" cy="50%" r={60} className="oryx-orbit-slow" style={{ transformOrigin: "50% 50%", animationDuration: "14s" }} />
        </g>
      );
    case "morphing_blob":
      return (
        <g fill={color} opacity={0.25}>
          <path d="M300,150 Q450,80 550,200 Q650,320 500,400 Q350,470 250,350 Q150,240 300,150 Z" className="oryx-morph" />
        </g>
      );
    case "spinning_gear":
      return (
        <g fill="none" stroke={color} strokeWidth={2} opacity={0.45}>
          <g className="oryx-spin" style={{ transformOrigin: "30% 30%", animationDuration: "12s" }}>
            <circle cx="30%" cy="30%" r={40} />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1="30%"
                y1="30%"
                x2={`${30 + 15 * Math.cos((i * Math.PI) / 4)}%`}
                y2={`${30 + 15 * Math.sin((i * Math.PI) / 4)}%`}
              />
            ))}
          </g>
          <g className="oryx-spin-rev" style={{ transformOrigin: "65% 65%", animationDuration: "9s" }}>
            <circle cx="65%" cy="65%" r={28} />
          </g>
        </g>
      );
    case "pulsing_wave":
      return (
        <g fill="none" stroke={color} strokeWidth={2} opacity={0.4}>
          {Array.from({ length: 4 }).map((_, i) => (
            <circle
              key={i}
              cx="50%"
              cy="50%"
              r={20}
              className="oryx-pulse"
              style={{ animationDelay: `${i * 1}s`, animationDuration: "4s" }}
            />
          ))}
        </g>
      );
    case "folding_origami":
      return (
        <g fill="none" stroke={color} strokeWidth={2} opacity={0.5}>
          {Array.from({ length: 6 }).map((_, i) => (
            <polygon
              key={i}
              points="0,-20 20,0 0,20 -20,0"
              transform={`translate(${(i * 17) % 90}%, ${(i * 47) % 90}%)`}
              className="oryx-fold"
              style={{ transformOrigin: "center", animationDelay: `${i * 0.7}s` }}
            />
          ))}
        </g>
      );
    case "glitch_square":
      return (
        <g fill={color} opacity={0.5}>
          <rect x="40%" y="40%" width={60} height={60} className="oryx-glitch" />
        </g>
      );
    case "twinkling_cross":
      return (
        <g fill={color} opacity={0.6}>
          {Array.from({ length: 10 }).map((_, i) => (
            <text
              key={i}
              x={`${(i * 43) % 95}%`}
              y={`${(i * 31) % 95}%`}
              fontSize={20}
              className="oryx-twinkle"
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              ✦
            </text>
          ))}
        </g>
      );
    case "swirling_vortex":
      return (
        <g fill={color} opacity={0.5}>
          {Array.from({ length: 10 }).map((_, i) => (
            <circle
              key={i}
              cx="50%"
              cy="50%"
              r={2}
              className="oryx-vortex"
              style={{
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${5 + (i % 3)}s`,
                transformOrigin: "center",
              }}
              transform={`translate(${i * 8}, 0)`}
            />
          ))}
        </g>
      );
    case "waving_ribbon":
      return (
        <g fill="none" stroke={color} strokeWidth={3} opacity={0.5}>
          <path d="M-50,300 Q150,200 350,300 T750,300" className="oryx-wave" />
        </g>
      );
    default:
      return null;
  }
}

const STINT_CSS = `
@keyframes oryxFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-30px); } }
.oryx-float { animation-name: oryxFloat; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }

@keyframes oryxRise { 0% { transform: translateY(0); opacity: 0.6; } 100% { transform: translateY(-140vh); opacity: 0; } }
.oryx-rise { animation-name: oryxRise; animation-timing-function: linear; animation-iteration-count: infinite; }

@keyframes oryxSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.oryx-spin { animation-name: oryxSpin; animation-timing-function: linear; animation-iteration-count: infinite; }
.oryx-spin-rev { animation: oryxSpin linear infinite reverse; }

@keyframes oryxFall { 0% { transform: translateY(0) rotate(0deg); } 100% { transform: translateY(115vh) rotate(180deg); } }
.oryx-fall { animation-name: oryxFall; animation-timing-function: linear; animation-iteration-count: infinite; }

.oryx-orbit-slow { animation: oryxSpin linear infinite; animation-duration: 20s; }
.oryx-orbit-rev { animation: oryxSpin linear infinite reverse; animation-duration: 16s; }

@keyframes oryxMorph {
  0%,100% { d: path("M300,150 Q450,80 550,200 Q650,320 500,400 Q350,470 250,350 Q150,240 300,150 Z"); }
  50% { d: path("M320,120 Q480,140 540,260 Q600,380 460,420 Q320,460 240,380 Q160,300 320,120 Z"); }
}
.oryx-morph { animation: oryxMorph 8s ease-in-out infinite; }

@keyframes oryxPulse { 0% { r: 10; opacity: 0.6; } 100% { r: 200; opacity: 0; } }
.oryx-pulse { animation-name: oryxPulse; animation-timing-function: ease-out; animation-iteration-count: infinite; }

@keyframes oryxFold { 0%,100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(0.3) rotate(90deg); } }
.oryx-fold { animation: oryxFold 5s ease-in-out infinite; }

@keyframes oryxGlitch {
  0%,100% { transform: translate(0,0); opacity: 0.5; }
  20% { transform: translate(-15px,5px); opacity: 0.8; }
  40% { transform: translate(10px,-8px); opacity: 0.3; }
  60% { transform: translate(-5px,10px); opacity: 0.7; }
  80% { transform: translate(12px,3px); opacity: 0.4; }
}
.oryx-glitch { animation: oryxGlitch 2.5s steps(2) infinite; }

@keyframes oryxTwinkle { 0%,100% { opacity: 0; } 50% { opacity: 1; } }
.oryx-twinkle { animation: oryxTwinkle 2.5s ease-in-out infinite; }

@keyframes oryxVortex {
  0% { transform: rotate(0deg) translateX(0) scale(1); opacity: 0.8; }
  100% { transform: rotate(720deg) translateX(-60px) scale(0.2); opacity: 0; }
}
.oryx-vortex { animation-name: oryxVortex; animation-timing-function: ease-in; animation-iteration-count: infinite; }

@keyframes oryxWave {
  0%,100% { d: path("M-50,300 Q150,200 350,300 T750,300"); }
  50% { d: path("M-50,300 Q150,400 350,300 T750,300"); }
}
.oryx-wave { animation: oryxWave 4s ease-in-out infinite; }
`;
