"use client";

import { useEffect, useRef, useState } from "react";

/* ─── CARD 01: CHITABIT (REALTIME CHAT + AI DEVBOT WORKFLOW) ─── */
export function ChitABitVisual() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.12)] pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-[#8A8D93]">SOCKET.IO // #DEV-CORE</span>
        <span className="inline-flex items-center gap-1.5 text-[#D98A3C]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D98A3C] animate-pulse" />
          60FPS · LIVE
        </span>
      </div>

      {/* Live Channel Feed */}
      <div className="flex-1 bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-3.5 font-mono text-[10px] space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[#EAE8E3]">
            <span className="text-[#D98A3C]">@vrushali</span> /ai review pr#48
          </span>
          <span className="text-[#8A8D93]">0.4ms</span>
        </div>
        <div className="border-l-2 border-[#D98A3C] pl-2.5 py-1 text-[#8A8D93] space-y-1">
          <p className="text-[#EAE8E3]">DevBot // 3 checks passed</p>
          <p>SQLite WAL mode active · 0 race conditions</p>
        </div>
        <div className="flex items-center justify-between text-[#8A8D93]">
          <span>
            <span className="text-[#EAE8E3]/80">@arnay</span> merged to main
          </span>
          <span className="text-[#D98A3C]">ACK</span>
        </div>
      </div>

      {/* Latency Telemetry */}
      <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-2.5">
          <span className="block text-[#8A8D93] text-[9px]">MESSAGE RTT</span>
          <span className="text-[#EAE8E3] font-semibold">8ms</span>
        </div>
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-2.5">
          <span className="block text-[#8A8D93] text-[9px]">PERSISTENCE</span>
          <span className="text-[#D98A3C] font-semibold">SQLITE WAL</span>
        </div>
      </div>
    </div>
  );
}

/* ─── CARD 02: GAMING-LIVE (COMPETITIVE ARENA + LIVE STREAM TELEMETRY) ─── */
export function GamingLiveVisual() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.12)] pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-[#8A8D93]">ARENA // LIVE_BATTLE</span>
        <span className="px-2 py-0.5 border border-[#D98A3C]/50 text-[#D98A3C]">
          212 PLAYERS CONNECTED
        </span>
      </div>

      {/* Live Match & Leaderboard */}
      <div className="flex-1 bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-3.5 font-mono text-[10px] space-y-2">
        <div className="flex items-center justify-between text-[#D98A3C] border-b border-[rgba(234,232,227,0.1)] pb-1.5">
          <span>fn twoSun() · 04:12</span>
          <span>LIVE</span>
        </div>
        <div className="flex items-center justify-between text-[#EAE8E3]">
          <span>01. @vrushali_dev</span>
          <span className="text-[#D98A3C]">2,480 PTS</span>
        </div>
        <div className="flex items-center justify-between text-[#8A8D93]">
          <span>02. @kuro_sys</span>
          <span>2,310 PTS</span>
        </div>
        <div className="flex items-center justify-between text-[#8A8D93]">
          <span>03. @neel_rs</span>
          <span>2,190 PTS</span>
        </div>
      </div>

      {/* Engine Metrics */}
      <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-2.5">
          <span className="block text-[#8A8D93] text-[9px]">STATE SYNC</span>
          <span className="text-[#EAE8E3] font-semibold">REDIS PUB/SUB</span>
        </div>
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-2.5">
          <span className="block text-[#8A8D93] text-[9px]">FRAME RATE</span>
          <span className="text-[#D98A3C] font-semibold">60FPS</span>
        </div>
      </div>
    </div>
  );
}

/* ─── CARD 01: OPENSOURCEHUB (ASCII WAVE CANVAS + TERMINAL + SPARKLINE) ─── */
export function OpenSourceHubVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    const chars = " .:-=+*#%@";

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.font = "10px monospace";
      ctx.textBaseline = "top";

      const cols = Math.floor(w / 8);
      const rows = Math.floor(h / 12);

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v =
            Math.sin(x * 0.22 + t) * 0.5 +
            Math.cos(y * 0.35 - t * 0.8) * 0.5;
          const norm = (v + 1) * 0.5;
          const charIdx = Math.min(
            chars.length - 1,
            Math.max(0, Math.floor(norm * chars.length))
          );
          ctx.fillStyle =
            norm > 0.78
              ? "rgba(217, 138, 60, 0.85)"
              : `rgba(234, 232, 227, ${0.15 + norm * 0.45})`;
          ctx.fillText(chars[charIdx], x * 8, y * 12);
        }
      }

      t += 0.045;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative h-full w-full flex flex-col justify-between gap-3 p-4 sm:p-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.12)] pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-[#8A8D93]">GITHUB_SYNC // STREAM</span>
        <span className="inline-flex items-center gap-1.5 text-[#D98A3C]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D98A3C] animate-pulse" />
          SYNCED · 2026
        </span>
      </div>

      {/* ASCII Wave Canvas */}
      <div className="relative w-full h-24 sm:h-28 bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={360}
          height={108}
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-1.5 right-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A8D93]">
          ASCII_WAVE // 60FPS
        </span>
      </div>

      {/* Live Commit Feed */}
      <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-3 font-mono text-[10px] space-y-1.5">
        <div className="flex items-center justify-between text-[#EAE8E3]">
          <span>
            <span className="text-[#D98A3C]">a94f21c</span> feat: mentor-match ws
          </span>
          <span className="text-[#8A8D93]">PR #142</span>
        </div>
        <div className="flex items-center justify-between text-[#8A8D93]">
          <span>
            <span className="text-[#EAE8E3]/70">7c08e11</span> sync: repo-index edge
          </span>
          <span>12ms</span>
        </div>
        <div className="flex items-center justify-between text-[#8A8D93]">
          <span>
            <span className="text-[#EAE8E3]/70">3b19d04</span> fix: graphql cursor
          </span>
          <span>MERGED</span>
        </div>
      </div>

      {/* Mentor-Score Sparkline */}
      <div className="flex items-center justify-between gap-4 bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] px-3 py-2">
        <div>
          <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#8A8D93]">
            MENTOR VELOCITY
          </span>
          <span className="font-mono text-xs font-semibold text-[#EAE8E3]">
            98.4 SCORE
          </span>
        </div>
        <svg className="w-28 h-8" viewBox="0 0 112 32" fill="none">
          <polyline
            points="2,26 18,22 32,24 48,14 64,17 80,8 96,11 110,4"
            stroke="#D98A3C"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="110" cy="4" r="2.5" fill="#D98A3C" />
        </svg>
      </div>
    </div>
  );
}

/* ─── CARD 02: STUDIOORBIT (WIREFRAME STAGING + QA PIN + POSTGRESQL LINK) ─── */
export function StudioOrbitVisual() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between gap-3 p-4 sm:p-5">
      {/* Top Status */}
      <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.12)] pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-[#8A8D93]">STAGING SANDBOX // QA</span>
        <span className="px-2 py-0.5 border border-[#D98A3C]/50 text-[#D98A3C]">
          QA PIN #04 — APPROVED
        </span>
      </div>

      {/* Floating Browser Blueprints + Animated Connector */}
      <div className="relative flex-1 min-h-[210px] flex flex-col justify-between gap-3">
        <div className="grid grid-cols-2 gap-3 relative z-10">
          {/* Blueprint Frame A */}
          <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.15)] p-3 space-y-2">
            <div className="flex items-center gap-1.5 border-b border-[rgba(234,232,227,0.1)] pb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4E5157]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#4E5157]" />
              <span className="font-mono text-[9px] text-[#8A8D93] ml-1">
                preview.orbit
              </span>
            </div>
            <div className="h-3 w-3/4 bg-[#1A1D22]" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-10 border border-[rgba(234,232,227,0.1)] bg-[#131518]" />
              <div className="h-10 border border-[#D98A3C]/50 bg-[#D98A3C]/10 relative">
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-[#D98A3C] text-[#0B0C0E] font-mono text-[8px] flex items-center justify-center font-bold">
                  4
                </span>
              </div>
            </div>
          </div>

          {/* Blueprint Frame B */}
          <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.15)] p-3 space-y-2 translate-y-3">
            <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.1)] pb-1.5">
              <span className="font-mono text-[9px] text-[#8A8D93]">TENANT_DB</span>
              <span className="font-mono text-[9px] text-[#EAE8E3]">DRIZZLE</span>
            </div>
            <div className="space-y-1.5 font-mono text-[9px] text-[#8A8D93]">
              <div className="flex justify-between">
                <span>milestones</span>
                <span className="text-[#EAE8E3]">12 rows</span>
              </div>
              <div className="flex justify-between">
                <span>qa_pins</span>
                <span className="text-[#D98A3C]">synced</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated SVG Connector: Staging Edge -> PostgreSQL */}
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.12)] px-4 py-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EAE8E3]">
            STAGING EDGE
          </span>
          <svg className="flex-1 h-4" viewBox="0 0 140 16" fill="none">
            <line
              x1="4"
              y1="8"
              x2="136"
              y2="8"
              stroke="rgba(234,232,227,0.2)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle cx="70" cy="8" r="3" fill="#D98A3C">
              <animate
                attributeName="cx"
                values="12;128;12"
                dur="2.8s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D98A3C]">
            POSTGRESQL
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── CARD 03: COURIERSTUDIO (P2P TOPOLOGY + AMBER STREAM + PAIRING CODE) ─── */
export function CourierStudioVisual() {
  return (
    <div className="relative h-full w-full flex flex-col justify-between gap-3 p-4 sm:p-5">
      {/* Top Pairing Code */}
      <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.12)] pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-[#8A8D93]">WEBRTC DATACHANNEL</span>
        <span className="px-2.5 py-0.5 bg-[#0B0C0E] border border-[#D98A3C]/60 text-[#D98A3C]">
          PAIRING CODE: 842-910
        </span>
      </div>

      {/* Animated SVG P2P Topology Diagram */}
      <div className="flex-1 min-h-[160px] bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] flex items-center justify-center p-4">
        <svg className="w-full h-32" viewBox="0 0 320 120" fill="none">
          {/* Glowing Amber Stream */}
          <path
            d="M 64 60 C 120 20, 200 100, 256 60"
            stroke="#D98A3C"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <path
            d="M 64 60 C 120 100, 200 20, 256 60"
            stroke="rgba(234,232,227,0.18)"
            strokeWidth="1"
          />
          <circle r="3.5" fill="#D98A3C">
            <animateMotion
              dur="2.2s"
              repeatCount="indefinite"
              path="M 64 60 C 120 20, 200 100, 256 60"
            />
          </circle>

          {/* NODE_A */}
          <rect
            x="16"
            y="38"
            width="56"
            height="44"
            fill="#131518"
            stroke="rgba(234,232,227,0.3)"
          />
          <text
            x="44"
            y="63"
            textAnchor="middle"
            fill="#EAE8E3"
            fontSize="9"
            fontFamily="monospace"
          >
            NODE_A
          </text>

          {/* NODE_B */}
          <rect
            x="248"
            y="38"
            width="56"
            height="44"
            fill="#131518"
            stroke="#D98A3C"
          />
          <text
            x="276"
            y="63"
            textAnchor="middle"
            fill="#D98A3C"
            fontSize="9"
            fontFamily="monospace"
          >
            NODE_B
          </text>
        </svg>
      </div>

      {/* Real-Time Throughput Telemetry */}
      <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-2.5">
          <span className="block text-[#8A8D93] text-[9px]">THROUGHPUT</span>
          <span className="text-[#EAE8E3] font-semibold">148 MB/s</span>
        </div>
        <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-2.5">
          <span className="block text-[#8A8D93] text-[9px]">LATENCY</span>
          <span className="text-[#D98A3C] font-semibold">&lt; 90ms</span>
        </div>
      </div>
    </div>
  );
}

/* ─── CARD 04: HOOKRELAY (HTTP INSPECTOR + JSON PAYLOAD + REPLAY PULSE) ─── */
export function HookRelayVisual() {
  const [replayCount, setReplayCount] = useState(0);
  const [pulsing, setPulsing] = useState(false);

  const handleReplay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setReplayCount((c) => c + 1);
    setPulsing(true);
    setTimeout(() => setPulsing(false), 600);
  };

  return (
    <div className="relative h-full w-full flex flex-col justify-between gap-3 p-4 sm:p-5">
      {/* Top Bar + Interactive REPLAY Button */}
      <div className="flex items-center justify-between border-b border-[rgba(234,232,227,0.12)] pb-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-[#8A8D93]">LOCAL TUNNEL // :4040</span>
        <button
          type="button"
          onClick={handleReplay}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 border transition-colors cursor-pointer ${
            pulsing
              ? "bg-[#D98A3C] text-[#0B0C0E] border-[#D98A3C]"
              : "bg-[#0B0C0E] text-[#D98A3C] border-[#D98A3C]/50 hover:bg-[#D98A3C] hover:text-[#0B0C0E]"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          REPLAY {replayCount > 0 ? `(${replayCount})` : ""}
        </button>
      </div>

      {/* Incoming HTTP Methods */}
      <div className="bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-3 font-mono text-[10px] space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[#EAE8E3]">
            <span className="text-[#D98A3C]">POST</span> /hook/check
          </span>
          <span className="text-[#D98A3C]">200 OK</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#EAE8E3]/80">
            <span className="text-[#D98A3C]">POST</span> /stripe/event
          </span>
          <span className="text-[#8A8D93]">200 OK</span>
        </div>
      </div>

      {/* Formatted JSON/TS Payload */}
      <pre className="flex-1 bg-[#0B0C0E] border border-[rgba(234,232,227,0.1)] p-3 font-mono text-[10px] leading-[1.45] overflow-hidden text-[#8A8D93]">
{`{
  "event": `}<span className="text-[#D98A3C]">&quot;invoice.paid&quot;</span>{`,
  "tunnel": `}<span className="text-[#EAE8E3]">&quot;local://8080&quot;</span>{`,
  "verified": `}<span className="text-[#D98A3C]">true</span>{`,
  "latency_ms": `}<span className="text-[#EAE8E3]">14</span>{`
}`}
      </pre>
    </div>
  );
}
