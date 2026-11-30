"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

// 0 = base, 100 = topo. Movimento apenas ilustrativo, sem metas ou pontuação.
export function featherPosition(clientY: number, top: number, height: number) {
  if (height <= 0) return 50;
  return Math.max(0, Math.min(100, Math.round((1 - (clientY - top) / height) * 100)));
}

export function CelesteFeather() {
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const featherRef = useRef<HTMLDivElement>(null);
  const motion = useRef({ current: 50, velocity: 0, target: 50, mode: "idle" as "idle" | "pointer" | "keyboard" | "hold", lastInput: 0, phase: Math.PI / 2, paused: false });

  function release() {
    const m = motion.current;
    m.mode = m.paused ? "hold" : "idle";
    // Recomeça o ciclo pela altura atual, não por uma extremidade fixa.
    m.phase = Math.acos(Math.max(-1, Math.min(1, (50 - m.current) / 42)));
    if (m.velocity < 0) m.phase = 2 * Math.PI - m.phase;
    m.target = m.current;
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous: number | null = null;
    let displayed = -1;
    function tick(now: number) {
      const m = motion.current;
      const dt = previous === null ? 0 : Math.min(.05, Math.max(0, (now - previous) / 1000));
      previous = now;
      if (m.mode === "pointer" && now - m.lastInput >= 1200) release();
      if (m.mode === "idle") {
        if (preference.matches) { m.target = m.current; m.velocity = 0; }
        else { m.phase = (m.phase + dt * 2 * Math.PI / 7) % (2 * Math.PI); m.target = 50 - 42 * Math.cos(m.phase); }
      }
      if (m.mode === "hold") { m.target = m.current; m.velocity = 0; }
      if (preference.matches) { m.current = m.target; m.velocity = 0; }
      else if (m.mode !== "hold") {
        // Mola criticamente amortecida: a posição e a velocidade são compartilhadas por todos os modos.
        const omega = 12;
        const error = m.current - m.target;
        const term = m.velocity + omega * error;
        const decay = Math.exp(-omega * dt);
        m.current = m.target + (error + term * dt) * decay;
        m.velocity = (m.velocity - omega * term * dt) * decay;
        if (m.current < 0 || m.current > 100) { m.current = Math.max(0, Math.min(100, m.current)); m.velocity = 0; }
      }
      if (featherRef.current) featherRef.current.style.top = `${76 - m.current * .52}%`;
      const rounded = Math.round(m.current);
      if (rounded !== displayed) { stageRef.current?.setAttribute("aria-valuenow", String(rounded)); displayed = rounded; }
      frame = window.requestAnimationFrame(tick);
    }
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function follow(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const m = motion.current;
    m.target = featherPosition(event.clientY, rect.top, rect.height);
    m.mode = "pointer";
    m.lastInput = performance.now();
  }
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const increments: Record<string, number> = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 20, PageDown: -20 };
    const m = motion.current;
    if (event.key === "Escape") { release(); return; }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault(); m.target = event.key === "Home" ? 0 : 100; m.mode = "keyboard"; return;
    }
    if (Object.prototype.hasOwnProperty.call(increments, event.key)) {
      event.preventDefault(); m.target = Math.max(0, Math.min(100, (m.mode === "keyboard" ? m.target : m.current) + increments[event.key])); m.mode = "keyboard";
    }
  }
  function togglePause() {
    const m = motion.current;
    m.paused = !m.paused;
    setPaused(m.paused);
    release();
  }
  return <figure className="celeste-breath">
    <div ref={stageRef} className="celeste-breath-stage" role="slider" tabIndex={0} aria-label="Altura da pena" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} aria-describedby="celeste-breath-help"
      onPointerMove={event => { if (event.pointerType === "mouse" || event.pointerType === "pen" || event.pointerType === "touch") follow(event); }}
      onPointerDown={follow}
      onPointerLeave={() => release()}
      onPointerCancel={() => release()} onBlur={() => { if (motion.current.mode === "keyboard") release(); }} onKeyDown={keyboard}>
      <div className="celeste-breath-sky" aria-hidden="true">
        {Array.from({length:24}, (_, i) => <span key={i} style={{left:`${(i*37+13)%100}%`,top:`${(i*59+7)%100}%`,opacity:.18+(i%5)*.12}}/>)}
      </div>
      <span className="celeste-breath-halo" aria-hidden="true"/>
      <span className="celeste-breath-halo celeste-breath-halo-outer" aria-hidden="true"/>
      <span className="celeste-breath-guide" aria-hidden="true"/>
      <span className="celeste-breath-direction celeste-breath-up" aria-hidden="true">↑ Inspire</span>
      <span className="celeste-breath-direction celeste-breath-down" aria-hidden="true">↓ Expire</span>
      <div ref={featherRef} className="celeste-breath-position" style={{top:"50%"}} aria-hidden="true">
        <svg viewBox="0 0 120 142" width="100" height="118" fill="none" focusable="false">
          <defs>
            <linearGradient id="celeste-feather-gold" x1="15" y1="125" x2="105" y2="5" gradientUnits="userSpaceOnUse"><stop stopColor="#be8553"/><stop offset=".5" stopColor="#f6cb86"/><stop offset="1" stopColor="#fff1c5"/></linearGradient>
          </defs>
          <path d="M25 117C9 88 26 35 101 10C109 52 86 99 25 117Z" fill="url(#celeste-feather-gold)" stroke="#ffdfaa" strokeWidth="1.7"/>
          <path d="M13 134Q50 82 95 20M33 105 23 76M44 89 35 59M58 71 52 40M70 54 70 29M34 103 66 96M48 84 82 76M62 65 94 56M77 44 99 36" stroke="#966a49" strokeWidth="1.5" strokeLinecap="round" opacity=".8"/>
          <path d="M13 134Q50 82 95 20" stroke="#fff1cd" strokeWidth="2.1" strokeLinecap="round"/>
        </svg>
      </div>
    </div>
    <figcaption>
      <strong>Em Celeste, respirar também é parte da jornada.</strong>
      <span id="celeste-breath-help">Mova o cursor para cima e para baixo, toque na área ou use as setas do teclado. Acompanhe a pena no seu ritmo.</span>
      <button className="celeste-breath-reset" type="button" onClick={togglePause} aria-pressed={paused}>{paused ? "Retomar movimento suave" : "Pausar movimento suave"}</button>
      <small>Interação ilustrativa inspirada no jogo, sem pontuação ou ritmo obrigatório.</small>
    </figcaption>
  </figure>;
}
