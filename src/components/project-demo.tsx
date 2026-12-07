"use client";

import { useState, type PointerEvent } from "react";

export function ProjectDemo({ kind }: { kind: "nudge" | "arxiv" }) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const [mode, setMode] = useState("Analyze");
  const [answer, setAnswer] = useState(false);

  function move(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPoint({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  }

  if (kind === "nudge") {
    return (
      <section className="container-shell section-space border-b border-zinc-800" aria-labelledby="nudge-preview-title">
        <div className="grid items-end gap-5 md:grid-cols-[.7fr_1.3fr] md:gap-12">
          <div>
            <p className="eyebrow">Nudge · product preview</p>
            <h2 id="nudge-preview-title" className="text-3xl font-medium tracking-[-.04em] text-zinc-50 sm:text-4xl">Point me to the next step.</h2>
          </div>
          <p className="body-copy max-w-2xl">Move your cursor over the workspace. The little buddy follows, just like the Nudge landing page demo.</p>
        </div>

        <div
          onPointerMove={move}
          onPointerLeave={() => setPoint(null)}
          className="relative mx-auto mt-8 max-w-5xl overflow-hidden rounded-[24px] border border-zinc-700 bg-[#f7f5f0] p-3 text-[#121417] shadow-2xl shadow-black/30 sm:p-6"
          aria-label="Interactive Nudge preview. Move your pointer over the application window."
        >
          <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl shadow-black/10">
            <div className="flex h-11 items-center gap-2 bg-[#20242a] px-4 text-xs font-semibold text-white/75">
              <i className="h-2.5 w-2.5 rounded-full bg-[#ff6b5f]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#ffc247]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#43d17f]" />
              <span className="ml-2">Simulation Controls</span>
              <span className="ml-auto hidden text-[10px] font-medium text-white/45 sm:inline">Project · Mesh Setup</span>
            </div>
            <div className="grid min-h-[250px] grid-cols-[58px_1fr] sm:min-h-[340px] sm:grid-cols-[150px_1fr]">
              <aside className="space-y-5 border-r border-[#dfe4ea] bg-[#f0f3f6] p-3 sm:p-6" aria-label="Application navigation">
                <p className="hidden text-[10px] font-bold uppercase tracking-widest text-[#5d6572] sm:block">Project</p>
                <div className="space-y-3"><span className="block h-2 w-full rounded-full bg-[#1388ff]" /><span className="block h-2 w-4/5 rounded-full bg-[#c8d0d9]" /><span className="block h-2 w-3/5 rounded-full bg-[#c8d0d9]" /></div>
                <div className="hidden space-y-3 sm:block"><span className="block h-2 w-full rounded-full bg-[#c8d0d9]" /><span className="block h-2 w-2/3 rounded-full bg-[#c8d0d9]" /></div>
              </aside>
              <div className="grid gap-4 p-3 sm:grid-cols-[1.2fr_.8fr] sm:gap-6 sm:p-6">
                <div className="relative grid min-h-36 place-items-center overflow-hidden rounded-md border border-[#dfe4ea] bg-[#e9eef3] sm:min-h-64">
                  <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(30deg, transparent 49%, #b6c4d3 50%, transparent 51%), linear-gradient(150deg, transparent 49%, #b6c4d3 50%, transparent 51%)", backgroundSize: "34px 34px" }} />
                  <div className="relative h-20 w-28 rotate-[-12deg] rounded border-2 border-[#1388ff]/70 bg-[#1388ff]/10 sm:h-32 sm:w-44" />
                  <span className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1 text-[9px] text-[#5d6572]">Mesh preview</span>
                </div>
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-[11px] font-bold text-[#121417] sm:text-sm">Mesh settings</p>
                  <div className="space-y-2 rounded-md border border-[#dfe4ea] bg-white p-3 sm:p-4">
                    <p className="text-[10px] text-[#5d6572]">Element size</p><div className="h-2 rounded-full bg-[#e4e9ef]"><div className="h-2 w-2/3 rounded-full bg-[#1388ff]" /></div>
                    <p className="pt-1 text-[10px] text-[#5d6572]">Refinement level</p><div className="h-2 rounded-full bg-[#e4e9ef]"><div className="h-2 w-1/2 rounded-full bg-[#3cbf88]" /></div>
                  </div>
                  <div className="rounded-md bg-[#f0f3f6] p-3 text-[10px] leading-relaxed text-[#5d6572] sm:text-xs">Where do I add a Python automation?</div>
                  <div className="flex items-center gap-2 text-[9px] font-semibold text-[#0d4f96] sm:text-[10px]"><span className="h-2 w-2 rounded-full bg-[#3cbf88]" /> Nudge is looking at this screen</div>
                </div>
              </div>
            </div>
          </div>
          {point && <span aria-hidden="true" className="nudge-cursor-buddy pointer-events-none absolute z-10" style={{ left: point.x + 16, top: point.y + 14 }}><span className="nudge-cursor-tip" /><span className="nudge-cursor-pulse" /></span>}
        </div>
        <p className="mt-3 text-center text-xs text-zinc-500">Interactive portfolio recreation of the Nudge landing-page demo. The interface is illustrative; no live application is running.</p>
        <style jsx>{`.nudge-cursor-buddy{width:26px;height:34px;transform:rotate(-9deg);filter:drop-shadow(0 5px 7px rgba(19,136,255,.35))}.nudge-cursor-tip{position:absolute;inset:0;background:linear-gradient(145deg,#1388ff,#3cbf88 72%,#f2a63b);clip-path:polygon(0 0,100% 55%,52% 67%,30% 100%)}.nudge-cursor-pulse{position:absolute;left:7px;top:7px;width:13px;height:13px;border:1px solid rgba(19,136,255,.7);border-radius:50%;animation:nudge-pulse 1.7s ease-out infinite}@keyframes nudge-pulse{0%{transform:scale(.7);opacity:.75}100%{transform:scale(2.4);opacity:0}}@media(prefers-reduced-motion:reduce){.nudge-cursor-pulse{animation:none;opacity:.5}}`}</style>
      </section>
    );
  }

  return (
    <section className="container-shell section-space" aria-labelledby="arxiv-preview-title">
      <p className="eyebrow">arXiv Expert · interface preview</p>
      <div className="grid gap-6 md:grid-cols-[.7fr_1.3fr] md:items-end">
        <h2 id="arxiv-preview-title" className="text-3xl font-medium tracking-[-.04em] text-zinc-50 sm:text-4xl">A research workspace built around your papers.</h2>
        <p className="body-copy max-w-2xl">Switch between the analysis and experiment-planning views, then open a clearly labeled example prompt.</p>
      </div>
      <div className="mt-8 overflow-hidden rounded-[20px] border border-[#d8dce2] bg-[#f7f8fa] text-[#262730] shadow-2xl shadow-black/30">
        <div className="flex min-h-12 items-center gap-3 border-b border-[#e6e8eb] bg-white px-4 sm:px-6"><span aria-hidden="true">📚</span><strong className="mr-auto text-sm">arXiv Expert</strong><span className="hidden text-xs text-[#737783] sm:inline">Research assistant</span><span className="h-2 w-2 rounded-full bg-[#53a66b]" /><span className="text-xs text-[#737783]">Local workspace</span></div>
        <div className="grid min-h-64 md:grid-cols-[240px_1fr]">
          <aside className="border-b border-[#e6e8eb] bg-[#f0f2f5] p-4 md:border-b-0 md:border-r"><p className="text-[10px] font-bold uppercase tracking-wider text-[#737783]">Expert</p><button type="button" className="mt-2 w-full rounded-md border border-[#d8dce2] bg-white p-2 text-left text-xs font-semibold">Research library <span className="float-right">⌄</span></button><button type="button" className="mt-3 w-full rounded-md bg-[#e1e7ff] px-3 py-2 text-left text-xs font-semibold text-[#33438a]">＋ New chat</button><p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#737783]">Recent chats</p><p className="mt-2 rounded-md px-2 py-2 text-xs">Methods across selected papers</p><p className="px-2 py-2 text-xs text-[#737783]">Notes on recent results</p></aside>
          <div className="p-4 sm:p-7">
            <div className="flex flex-wrap items-center gap-2"><strong className="mr-auto text-sm">Research library</strong>{["Analyze", "Experiment Designer"].map((item) => <button key={item} type="button" aria-pressed={mode === item} onClick={() => { setMode(item); setAnswer(false); }} className={`rounded-md border px-3 py-2 text-xs font-medium ${mode === item ? "border-[#4b5cc4] bg-[#4b5cc4] text-white" : "border-[#d8dce2] bg-white text-[#454955]"}`}>{item}</button>)}</div>
            <div className="mt-5 rounded-lg border border-[#e6e8eb] bg-white p-4 sm:p-5"><p className="text-xs font-semibold">{mode}</p><p className="mt-2 text-xs leading-5 text-[#737783]">Ask about your saved papers, or plan an experiment using the methods you have been reading.</p><div className="mt-4 flex gap-2 rounded-md border border-[#e0e3e8] p-2"><span className="flex-1 text-xs text-[#9a9da6]">Ask a question about your library…</span><button type="button" aria-expanded={answer} onClick={() => setAnswer(!answer)} className="rounded bg-[#4b5cc4] px-3 py-1.5 text-xs font-medium text-white">{answer ? "Hide example" : "Example"}</button></div>{answer && <p className="mt-3 rounded-md bg-[#f2f4fb] p-3 text-xs leading-5 text-[#454955]">Example prompt: {mode === "Analyze" ? "Compare the methods and findings across selected papers." : "Use these papers to frame an experiment, including its controls."}</p>}</div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-zinc-500">Illustrative recreation of the Streamlit interface. Example text is not a live model response.</p>
    </section>
  );
}
