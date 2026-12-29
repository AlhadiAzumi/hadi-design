"use client";

import { useEffect, useState } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

export function BriefModal() {
  const { briefOpen, closeBrief, t, toast, locale, briefPreset } = useSite();
  const [type, setType] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ type?: string; timeline?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (briefOpen && briefPreset) setType(briefPreset);
  }, [briefOpen, briefPreset]);

  const reset = () => { setType(""); setTimeline(""); setBudget(""); setMessage(""); setErrors({}); setSent(false); };
  const close = () => { closeBrief(); reset(); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!type) next.type = t.brief.errType;
    if (!timeline) next.timeline = t.brief.errTimeline;
    if (message.trim().length < 10) next.message = t.brief.errMessage;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(locale === "en" ? `[Design Order] ${type} - from portfolio` : `[Order Desain] ${type} - dari portofolio`);
    const body = encodeURIComponent(
      locale === "en"
        ? `Hi Alhadi,\n\nI'd like to discuss a design project.\n\nProject type: ${type}\nTimeline: ${timeline}\nBudget range: ${budget || "Not specified"}\n\nMessage:\n${message}\n\n---\nSent from Alhadi Azumi's portfolio`
        : `Halo Alhadi,\n\nAku ingin tanya soal order desain.\n\nJenis desain: ${type}\nWaktu pengerjaan: ${timeline}\nBudget: ${budget || "Belum ditentukan"}\n\nDetail kebutuhan:\n${message}\n\n---\nDikirim dari portofolio Alhadi Azumi`
    );
    window.location.href = `mailto:alhadiazumifw@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    toast(t.brief.sent);
    setTimeout(() => { close(); }, 1600);
  };

  if (!briefOpen) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={t.brief.title}>
      <button className="absolute inset-0 bg-black/35" aria-label="Close" onClick={close} />
      <div className="relative mx-auto mt-[5vh] max-h-[90vh] w-[min(100%-2rem,720px)] overflow-y-auto rounded-[6px] border border-[var(--border)] bg-[var(--bg-elev)] shadow-sm">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">Project brief</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">{t.brief.title}</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{t.brief.sub}</p>
          </div>
          <button onClick={close} className="icon-btn shrink-0" aria-label="Close"><X size={16} /></button>
        </div>

        {sent ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"><CheckCircle2 size={28} /></div>
            <p className="mt-5 font-display text-xl font-semibold text-[var(--fg)]">{t.brief.sent}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">alhadiazumifw@gmail.com</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-6 px-6 py-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--fg)]">{t.brief.projectType} <span className="text-[var(--accent)]">*</span></label>
              <div className="flex flex-wrap gap-2">
                {t.brief.types.map((opt) => (<button type="button" key={opt} onClick={() => setType(opt)} className="chip" data-active={type === opt}>{opt}</button>))}
              </div>
              {errors.type && <p className="mt-2 text-xs text-[var(--accent)]">{errors.type}</p>}
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--fg)]">{t.brief.timeline} <span className="text-[var(--accent)]">*</span></label>
                <div className="flex flex-wrap gap-2">
                  {t.brief.timelines.map((opt) => (<button type="button" key={opt} onClick={() => setTimeline(opt)} className="chip" data-active={timeline === opt}>{opt}</button>))}
                </div>
                {errors.timeline && <p className="mt-2 text-xs text-[var(--accent)]">{errors.timeline}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--fg)]">{t.brief.budget}</label>
                <div className="flex flex-wrap gap-2">
                  {t.brief.budgets.map((opt) => (<button type="button" key={opt} onClick={() => setBudget(opt)} className="chip" data-active={budget === opt}>{opt}</button>))}
                </div>
              </div>
            </div>
            <div>
              <label htmlFor="brief-message" className="mb-2 block text-sm font-medium text-[var(--fg)]">{t.brief.message} <span className="text-[var(--accent)]">*</span></label>
              <textarea id="brief-message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder={t.brief.messagePh} className={cn("w-full rounded-[4px] border bg-[var(--bg-soft)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--muted-2)] outline-none transition-colors", errors.message ? "border-[var(--accent)]" : "border-[var(--border)] focus:border-[var(--fg)]")} />
              <div className="mt-2 flex items-center justify-between gap-4">
                {errors.message ? <p className="text-xs text-[var(--accent)]">{errors.message}</p> : <span />}
                <span className="font-mono-label text-[10px] text-[var(--muted-2)]">{message.trim().length}/500</span>
              </div>
            </div>
            <div className="flex flex-col-reverse items-stretch gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--muted)]">{locale === "en" ? "This opens your email client with a pre-filled brief." : "Ini akan membuka email client dengan brief yang sudah terisi."}</p>
              <div className="flex items-center gap-3">
                <button type="button" onClick={close} className="btn-secondary justify-center">{t.brief.cancel}</button>
                <button type="submit" className="btn-primary justify-center"><Send size={15} />{t.brief.send}</button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
