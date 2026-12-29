"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2, Copy, Check } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { cn } from "@/lib/utils";

export function BriefModal() {
  const { briefOpen, closeBrief, t, toast, locale, briefPreset } = useSite();
  const [typeOverride, setTypeOverride] = useState<string | null>(null);
  const type = typeOverride !== null ? typeOverride : briefPreset;
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ type?: string; timeline?: string; message?: string }>({});
  const [sent, setSent] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const reset = useCallback(() => {
    setTypeOverride(null);
    setTimeline("");
    setBudget("");
    setMessage("");
    setErrors({});
    setSent(false);
    setCopiedBrief(false);
  }, []);

  const close = useCallback(() => {
    closeBrief();
    window.setTimeout(reset, 220);
  }, [closeBrief, reset]);

  useEffect(() => {
    if (!briefOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [briefOpen, close]);

  const buildBriefText = () =>
    locale === "en"
      ? `Hi Alhadi,\n\nI'd like to discuss a design project.\n\nProject type: ${type || "Not selected"}\nTimeline: ${timeline || "Not selected"}\nBudget range: ${budget || "Not specified"}\n\nMessage:\n${message}\n\n---\nSent from Alhadi Azumi's portfolio`
      : `Halo Alhadi,\n\nAku ingin tanya soal order desain.\n\nJenis desain: ${type || "Belum dipilih"}\nWaktu pengerjaan: ${timeline || "Belum dipilih"}\nBudget: ${budget || "Belum ditentukan"}\n\nDetail kebutuhan:\n${message}\n\n---\nDikirim dari portofolio Alhadi Azumi`;

  const validate = () => {
    const next: typeof errors = {};
    if (!type) next.type = t.brief.errType;
    if (!timeline) next.timeline = t.brief.errTimeline;
    if (message.trim().length < 10) next.message = t.brief.errMessage;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const copySummary = async () => {
    if (!validate()) return;
    await navigator.clipboard.writeText(buildBriefText());
    setCopiedBrief(true);
    toast(locale === "id" ? "Ringkasan brief disalin!" : "Brief summary copied!");
    setTimeout(() => setCopiedBrief(false), 1800);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      locale === "en"
        ? `[Design Order] ${type} - from portfolio`
        : `[Order Desain] ${type} - dari portofolio`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:alhadiazumifw@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    toast(t.brief.sent);
    setTimeout(() => {
      close();
    }, 1700);
  };

  return (
    <AnimatePresence>
      {briefOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.brief.title}
        >
          <button
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            aria-label="Close"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 max-h-[90vh] w-full max-w-[700px] overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  Project brief
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  {t.brief.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">{t.brief.sub}</p>
              </div>
              <button onClick={close} className="icon-btn shrink-0" aria-label="Close">
                <X size={16} />
              </button>
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <CheckCircle2 size={32} />
                </div>
                <p className="mt-5 font-display text-xl font-semibold text-[var(--fg)]">
                  {t.brief.sent}
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">alhadiazumifw@gmail.com</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6 px-6 py-6">
                <div>
                  <label className="mb-2.5 block text-sm font-semibold text-[var(--fg)]">
                    {t.brief.projectType} <span className="text-[var(--accent)]">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {t.brief.types.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => {
                          setTypeOverride(opt);
                          setErrors((prev) => ({ ...prev, type: undefined }));
                        }}
                        className="chip"
                        data-active={type === opt}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {errors.type && (
                    <p className="mt-2 text-xs font-medium text-rose-500">{errors.type}</p>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2.5 block text-sm font-semibold text-[var(--fg)]">
                      {t.brief.timeline} <span className="text-[var(--accent)]">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {t.brief.timelines.map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => {
                            setTimeline(opt);
                            setErrors((prev) => ({ ...prev, timeline: undefined }));
                          }}
                          className="chip"
                          data-active={timeline === opt}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.timeline && (
                      <p className="mt-2 text-xs font-medium text-rose-500">{errors.timeline}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-2.5 block text-sm font-semibold text-[var(--fg)]">
                      {t.brief.budget}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {t.brief.budgets.map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => setBudget(opt)}
                          className="chip"
                          data-active={budget === opt}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="brief-message" className="mb-2.5 block text-sm font-semibold text-[var(--fg)]">
                    {t.brief.message} <span className="text-[var(--accent)]">*</span>
                  </label>
                  <textarea
                    id="brief-message"
                    value={message}
                    maxLength={500}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (e.target.value.trim().length >= 10) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    rows={4}
                    placeholder={t.brief.messagePh}
                    className={cn(
                      "w-full rounded-2xl border bg-[var(--bg-soft)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--muted-2)] outline-none transition-colors",
                      errors.message
                        ? "border-rose-500"
                        : "border-[var(--border)] focus:border-[var(--accent)]"
                    )}
                  />
                  <div className="mt-2 flex items-center justify-between gap-4">
                    {errors.message ? (
                      <p className="text-xs font-medium text-rose-500">{errors.message}</p>
                    ) : (
                      <span className="text-[11px] text-[var(--muted-2)]">
                        {locale === "id"
                          ? "Bisa salin ringkasan untuk ditempel ke DM/chat."
                          : "You can also copy the brief summary for DM/chat."}
                      </span>
                    )}
                    <span className="shrink-0 font-mono-label text-[10px] text-[var(--muted-2)]">
                      {message.trim().length}/500
                    </span>
                  </div>
                </div>

                <div className="flex flex-col-reverse items-stretch gap-2.5 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={copySummary}
                    className="btn-secondary justify-center !py-2.5"
                  >
                    {copiedBrief ? <Check size={14} className="text-[#10b981]" /> : <Copy size={14} />}
                    {copiedBrief
                      ? locale === "id"
                        ? "Tersalin"
                        : "Copied"
                      : locale === "id"
                      ? "Salin ringkasan"
                      : "Copy summary"}
                  </button>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={close}
                      className="btn-secondary flex-1 justify-center !py-2.5 sm:flex-none"
                    >
                      {t.brief.cancel}
                    </button>
                    <button
                      type="submit"
                      className="btn-primary flex-1 justify-center !py-2.5 sm:flex-none"
                    >
                      <Send size={14} />
                      {t.brief.send}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
