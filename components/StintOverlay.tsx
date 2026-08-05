"use client";

import { StintId } from "@/lib/stints";

export default function StintOverlay({ stint, color }: { stint: StintId; color: string }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" className="absolute inset-0">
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
        <g fill={color} opacity={0.7}>
          {Array.from({ length: 18 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 137) % 1000}
              cy={(i * 213) % 1000}
              r={6 + (i % 5) * 3}
              className="oryx-float"
              style={{ animationDelay: `${i * 0.3}s`, animationDuration: `${5 + (i % 4)}s` }}
            />
          ))}
        </g>
      );

    case "bubble_constant":
      return (
        <g fill="none" stroke={color} strokeWidth={4} opacity={0.7}>
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 173) % 1000}
              cy={1100}
              r={20 + (i % 5) * 10}
              className="oryx-rise"
              style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${7 + (i % 4)}s` }}
            />
          ))}
        </g>
      );

    case "diamond_rotate":
      return (
        <g fill="none" stroke={color} strokeWidth={4} opacity={0.75}>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              x={(i * 231) % 900}
              y={(i * 317) % 900}
              width={50}
              height={50}
              className="oryx-spin"
              style={{
                transformOrigin: `${(i * 231) % 900 + 25}px ${(i * 317) % 900 + 25}px`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${8 + (i % 5)}s`,
              }}
            />
          ))}
        </g>
      );

    case "cascading_blocks":
      return (
        <g fill={color} opacity={0.7}>
          {Array.from({ length: 16 }).map((_, i) => (
            <rect
              key={i}
              x={(i * 127) % 1000}
              y={-50}
              width={28}
              height={28}
              className="oryx-fall"
              style={{ animationDelay: `${i * 0.35}s`, animationDuration: `${6 + (i % 4)}s` }}
            />
          ))}
        </g>
      );

    case "orbiting_rings":
      return (
        <g fill="none" stroke={color} strokeWidth={3} opacity={0.6}>
          <g className="oryx-orbit-a">
            <circle cx="500" cy="500" r={0} />
            <circle cx="500" cy="120" r={26} fill={color} stroke="none" />
          </g>
          <g className="oryx-orbit-b">
            <circle cx="500" cy="500" r={0} />
            <circle cx="500" cy="240" r={18} fill={color} stroke="none" />
          </g>
          <g className="oryx-orbit-c">
            <circle cx="500" cy="500" r={0} />
            <circle cx="500" cy="340" r={14} fill={color} stroke="none" />
          </g>
          <circle cx="500" cy="500" r={380} opacity={0.35} />
          <circle cx="500" cy="500" r={260} opacity={0.35} />
          <circle cx="500" cy="500" r={160} opacity={0.35} />
        </g>
      );

    case "morphing_blob":
      return (
        <g fill={color} opacity={0.35}>
          <path className="oryx-morph" />
        </g>
      );

    case "spinning_gear":
      return (
        <g fill="none" stroke={color} strokeWidth={5} opacity={0.7} strokeLinecap="round">
          <g className="oryx-spin" style={{ transformOrigin: "300px 350px", animationDuration: "10s" }}>
            <circle cx="300" cy="350" r={70} />
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i * Math.PI * 2) / 10;
              const x1 = 300 + 70 * Math.cos(angle);
              const y1 = 350 + 70 * Math.sin(angle);
              const x2 = 300 + 100 * Math.cos(angle);
              const y2 = 350 + 100 * Math.sin(angle);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
          <g className="oryx-spin-rev" style={{ transformOrigin: "650px 650px", animationDuration: "7s" }}>
            <circle cx="650" cy="650" r={50} />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * Math.PI * 2) / 8;
              const x1 = 650 + 50 * Math.cos(angle);
              const y1 = 650 + 50 * Math.sin(angle);
              const x2 = 650 + 74 * Math.cos(angle);
              const y2 = 650 + 74 * Math.sin(angle);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        </g>
      );

    case "pulsing_wave":
      return (
        <g fill="none" stroke={color} strokeWidth={4} opacity={0.65}>
          {Array.from({ length: 5 }).map((_, i) => (
            <circle
              key={i}
              cx="500"
              cy="500"
              r={20}
              className="oryx-pulse"
              style={{ animationDelay: `${i * 0.8}s`, animationDuration: "4s" }}
            />
          ))}
        </g>
      );

    case "folding_origami":
      return (
        <g fill="none" stroke={color} strokeWidth={4} opacity={0.7}>
          {Array.from({ length: 7 }).map((_, i) => {
            const cx = (i * 149) % 900 + 50;
            const cy = (i * 271) % 900 + 50;
            return (
              <polygon
                key={i}
                points="0,-30 30,0 0,30 -30,0"
                transform={`translate(${cx}, ${cy})`}
                className="oryx-fold"
                style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${i * 0.5}s` }}
              />
            );
          })}
        </g>
      );

    case "glitch_square":
      return (
        <g fill={color}>
          {Array.from({ length: 6 }).map((_, i) => (
            <rect
              key={i}
              x={(i * 173) % 900}
              y={(i * 231) % 900}
              width={40}
              height={40}
              className="oryx-glitch"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </g>
      );

    case "twinkling_cross":
      return (
        <g fill={color}>
          {Array.from({ length: 14 }).map((_, i) => (
            <text
              key={i}
              x={(i * 97) % 950}
              y={(i * 151) % 950}
              fontSize={32}
              className="oryx-twinkle"
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              ✦
            </text>
          ))}
        </g>
      );

    case "swirling_vortex":
      return (
        <g fill={color}>
          {Array.from({ length: 24 }).map((_, i) => (
            <circle
              key={i}
              cx="500"
              cy="500"
              r={7}
              className="oryx-vortex"
              style={{
                animationDelay: `${i * 0.12}s`,
                animationDuration: "4.5s",
              }}
              transform={`rotate(${i * 15} 500 500) translate(${20 + i * 14} 0)`}
            />
          ))}
        </g>
      );

    case "waving_ribbon":
      return (
        <g fill={color} opacity={0.55}>
          <path className="oryx-wave" />
        </g>
      );

    default:
      return null;
  }
}

const STINT_CSS = `
@keyframes oryxFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-70px); } }
.oryx-float { animation-name: oryxFloat; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }

@keyframes oryxRise { 0% { transform: translateY(0); opacity: 0.8; } 100% { transform: translateY(-1300px); opacity: 0; } }
.oryx-rise { animation-name: oryxRise; animation-timing-function: linear; animation-iteration-count: infinite; }

@keyframes oryxSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.oryx-spin { animation-name: oryxSpin; animation-timing-function: linear; animation-iteration-count: infinite; }
.oryx-spin-rev { animation: oryxSpin linear infinite reverse; }

@keyframes oryxFall { 0% { transform: translateY(0) rotate(0deg); } 100% { transform: translateY(1100px) rotate(360deg); } }
.oryx-fall { animation-name: oryxFall; animation-timing-function: linear; animation-iteration-count: infinite; }

@keyframes oryxOrbitA { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.oryx-orbit-a { animation: oryxOrbitA 9s linear infinite; transform-origin: 500px 500px; transform-box: fill-box; }
.oryx-orbit-b { animation: oryxOrbitA 13s linear infinite reverse; transform-origin: 500px 500px; transform-box: fill-box; }
.oryx-orbit-c { animation: oryxOrbitA 6s linear infinite; transform-origin: 500px 500px; transform-box: fill-box; }

.oryx-morph {
  animation: oryxMorph 6s ease-in-out infinite;
}
@keyframes oryxMorph {
  0%   { d: path("M500,200 C700,200 780,350 750,500 C720,650 600,780 450,760 C300,740 220,600 240,450 C260,300 350,200 500,200 Z"); }
  33%  { d: path("M500,180 C680,220 820,320 800,480 C780,640 620,760 460,740 C300,720 200,560 220,420 C240,280 360,150 500,180 Z"); }
  66%  { d: path("M480,220 C650,180 780,300 790,460 C800,620 660,770 500,780 C340,790 220,650 230,480 C240,320 340,250 480,220 Z"); }
  100% { d: path("M500,200 C700,200 780,350 750,500 C720,650 600,780 450,760 C300,740 220,600 240,450 C260,300 350,200 500,200 Z"); }
}

@keyframes oryxPulse { 0% { r: 10; opacity: 0.7; } 100% { r: 460; opacity: 0; } }
.oryx-pulse { animation-name: oryxPulse; animation-timing-function: ease-out; animation-iteration-count: infinite; }

@keyframes oryxFold { 0%,100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(0.25) rotate(180deg); } }
.oryx-fold { animation: oryxFold 4.5s ease-in-out infinite; transform-box: fill-box; }

@keyframes oryxGlitch {
  0%,100% { opacity: 0; transform: translate(0,0); }
  5% { opacity: 0.9; transform: translate(-20px,10px); }
  10% { opacity: 0; }
  45% { opacity: 0; }
  50% { opacity: 0.9; transform: translate(15px,-15px); }
  55% { opacity: 0; }
}
.oryx-glitch { animation: oryxGlitch 3s steps(1) infinite; transform-box: fill-box; }

@keyframes oryxTwinkle { 0%,100% { opacity: 0; transform: scale(0.6); } 50% { opacity: 1; transform: scale(1.3); } }
.oryx-twinkle { animation: oryxTwinkle 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }

@keyframes oryxVortex {
  0% { transform: rotate(0deg) translateX(0) scale(1); opacity: 0.9; }
  100% { transform: rotate(1080deg) translateX(-460px) scale(0.15); opacity: 0; }
}
.oryx-vortex { animation-name: oryxVortex; animation-timing-function: cubic-bezier(0.4,0,0.6,1); animation-iteration-count: infinite; transform-box: fill-box; transform-origin: center; }

@keyframes oryxWave {
  0%,100% { d: path("M-100,500 C100,380 200,620 400,500 C600,380 700,620 900,500 C1000,440 1080,460 1100,500 L1100,560 C1080,600 1000,580 900,560 C700,680 600,440 400,560 C200,680 100,440 -100,560 Z"); }
  50% { d: path("M-100,500 C100,640 200,360 400,500 C600,640 700,360 900,500 C1000,560 1080,540 1100,500 L1100,440 C1080,400 1000,420 900,440 C700,320 600,560 400,440 C200,320 100,560 -100,440 Z"); }
}
.oryx-wave { animation: oryxWave 5s ease-in-out infinite; }
`;
