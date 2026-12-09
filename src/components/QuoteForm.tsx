"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  BUDGETS,
  LIMITS,
  SCOPE_OPTIONS,
  SERVICES,
  TIMELINES,
  hasErrors,
  isScoped,
  normalise,
  validate,
  type QuoteErrors,
} from "@/lib/quote";

type Status = "idle" | "sending" | "sent" | "error";

const card =
  "flex min-h-14 cursor-pointer items-center justify-between gap-4 border border-hairline px-4 py-3.5 text-[17px] leading-snug transition-colors duration-200 hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink";
const field =
  "mt-2 block min-h-14 w-full border border-hairline bg-paper px-4 text-[17px] text-ink placeholder:text-muted focus:border-ink focus:outline-2 focus:outline-offset-3 focus:outline-ink aria-[invalid=true]:border-ink";

/** One numbered step: "01" label, a legend and its content. */
function Step({ n, title, hint, error, errorId, children }: { n: string; title: string; hint?: string; error?: string; errorId: string; children: ReactNode }) {
  return (
    <fieldset className="m-0 grid min-w-0 gap-x-(--g) gap-y-6 border-0 border-t border-hairline p-0 pt-8 pb-12 sm:grid-cols-[88px_minmax(0,1fr)]">
      <span aria-hidden="true" className="text-[15px] font-medium tracking-[0.04em] text-muted tabular-nums">
        {n}
      </span>
      <div className="min-w-0">
        <legend className="float-left w-full p-0 text-[clamp(24px,2.4vw,32px)] leading-tight font-medium tracking-[-0.02em]">
          <span className="sr-only">Step {n}: </span>
          {title}
        </legend>
        {hint && <p className="clear-both mt-2 text-muted">{hint}</p>}
        <div className="clear-both pt-6">{children}</div>
        {error && (
          <p id={errorId} role="alert" className="mt-4 text-[15px] font-medium text-ink">
            <span aria-hidden="true">↳ </span>
            {error}
          </p>
        )}
      </div>
    </fieldset>
  );
}

function Text({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mono text-muted">
        {label}
        {optional && <span className="normal-case tracking-normal"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[15px] font-medium text-ink">
          <span aria-hidden="true">↳ </span>
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);

  const [services, setServices] = useState<string[]>([]);
  const [scope, setScope] = useState<Record<string, string>>({});
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const scoped = services.filter(isScoped);

  const toggleService = (s: string, on: boolean) => {
    setErrors((e) => ({ ...e, services: undefined }));
    setServices((cur) => {
      // "Not sure yet" stands alone; picking a real service clears it, and the other way round
      if (on) return s === "Not sure yet" ? ["Not sure yet"] : [...cur.filter((x) => x !== "Not sure yet"), s];
      return cur.filter((x) => x !== s);
    });
  };

  const clearError = (k: keyof QuoteErrors) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const data = normalise({
      services,
      scope,
      timeline,
      budget,
      name: fd.get("name"),
      email: fd.get("email"),
      business: fd.get("business"),
      link: fd.get("link"),
      project: fd.get("project"),
    });
    const found = validate(data);
    setErrors(found);
    setServerError("");
    if (hasErrors(found)) {
      // Move focus to the first thing that needs fixing
      const order: [keyof QuoteErrors, string][] = [
        ["services", `[name="services"]`],
        ["scope", `[data-scope-missing] input`],
        ["timeline", `[name="timeline"]`],
        ["budget", `[name="budget"]`],
        ["name", `[name="name"]`],
        ["email", `[name="email"]`],
        ["business", `[name="business"]`],
        ["link", `[name="link"]`],
        ["project", `[name="project"]`],
      ];
      const first = order.find(([k]) => found[k]);
      // wait a frame so aria-invalid and messages are in the DOM
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(first?.[1] ?? "")?.focus());
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website_url: fd.get("website_url"), startedAt: startedAt.current }),
      });
      const out = (await res.json().catch(() => ({}))) as { error?: string; errors?: QuoteErrors };
      if (!res.ok) {
        if (out.errors) setErrors(out.errors);
        setServerError(out.error ?? "That didn't send. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setServerError("That didn't send. Check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border-t border-ink pt-8 pb-16 outline-none">
        <span className="mono text-muted">Request sent</span>
        <p className="mt-4 text-[clamp(32px,4.4vw,56px)] leading-[1.05] font-medium tracking-[-0.03em]">Received.</p>
        <p className="mt-3 text-[clamp(20px,2vw,28px)] leading-snug text-muted">I&apos;ll reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Request a quote">
      {/* 01 */}
      <Step n="01" title="What do you need?" hint="Choose all that apply." error={errors.services} errorId={id("services-error")}>
        <div className="grid gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <label key={s} className={card}>
              <input
                type="checkbox"
                name="services"
                value={s}
                checked={services.includes(s)}
                onChange={(e) => toggleService(s, e.target.checked)}
                aria-describedby={errors.services ? id("services-error") : undefined}
                className="sr-only"
              />
              <span>{s}</span>
              <span aria-hidden="true" className="mono">{services.includes(s) ? "Selected" : ""}</span>
            </label>
          ))}
        </div>
      </Step>

      {/* 02 */}
      <Step n="02" title="Scope" hint={scoped.length ? "One choice for each service." : undefined} error={errors.scope} errorId={id("scope-error")}>
        {scoped.length === 0 ? (
          <p className="text-muted">
            {services.includes("Not sure yet")
              ? "No problem. I'll suggest a scope in the quote."
              : "Choose what you need in step 01 and the scope questions appear here."}
          </p>
        ) : (
          <div className="grid gap-10">
            {scoped.map((s) => {
              const missing = errors.scopeMissing?.includes(s);
              return (
                <div key={s} role="radiogroup" aria-label={`${s} scope`} data-scope-missing={missing ? "" : undefined}>
                  <p className="mono mb-3 text-muted">{s}</p>
                  <div className="grid gap-3">
                    {SCOPE_OPTIONS[s].map((o) => (
                      <label key={o} className={card}>
                        <input
                          type="radio"
                          name={`scope-${s}`}
                          value={o}
                          checked={scope[s] === o}
                          onChange={() => {
                            setScope((cur) => ({ ...cur, [s]: o }));
                            setErrors((e) => ({ ...e, scope: undefined, scopeMissing: e.scopeMissing?.filter((x) => x !== s) }));
                          }}
                          aria-describedby={errors.scope ? id("scope-error") : undefined}
                          className="sr-only"
                        />
                        <span>{o}</span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Step>

      {/* 03 */}
      <Step n="03" title="Timeline" error={errors.timeline} errorId={id("timeline-error")}>
        <div role="radiogroup" aria-label="Timeline" className="grid gap-3 sm:grid-cols-3">
          {TIMELINES.map((t) => (
            <label key={t} className={card}>
              <input
                type="radio"
                name="timeline"
                value={t}
                checked={timeline === t}
                onChange={() => {
                  setTimeline(t);
                  clearError("timeline");
                }}
                aria-describedby={errors.timeline ? id("timeline-error") : undefined}
                className="sr-only"
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </Step>

      {/* 04 */}
      <Step n="04" title="Budget range" hint="In USD." error={errors.budget} errorId={id("budget-error")}>
        <div role="radiogroup" aria-label="Budget range in USD" className="grid gap-3 sm:grid-cols-2">
          {BUDGETS.map((b) => (
            <label key={b} className={card}>
              <input
                type="radio"
                name="budget"
                value={b}
                checked={budget === b}
                onChange={() => {
                  setBudget(b);
                  clearError("budget");
                }}
                aria-describedby={errors.budget ? id("budget-error") : undefined}
                className="sr-only"
              />
              <span>{b}</span>
            </label>
          ))}
        </div>
      </Step>

      {/* 05 */}
      <Step n="05" title="About you" errorId={id("about-error")}>
        <div className="grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Text id={id("name")} label="Name" error={errors.name}>
              <input id={id("name")} name="name" type="text" autoComplete="name" maxLength={LIMITS.name + 1} required
                aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? `${id("name")}-error` : undefined}
                onChange={() => clearError("name")} className={field} />
            </Text>
            <Text id={id("email")} label="Email" error={errors.email}>
              <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} maxLength={LIMITS.email + 1} required
                aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? `${id("email")}-error` : undefined}
                onChange={() => clearError("email")} className={field} />
            </Text>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <Text id={id("business")} label="Business name" error={errors.business}>
              <input id={id("business")} name="business" type="text" autoComplete="organization" maxLength={LIMITS.business + 1} required
                aria-invalid={errors.business ? true : undefined} aria-describedby={errors.business ? `${id("business")}-error` : undefined}
                onChange={() => clearError("business")} className={field} />
            </Text>
            <Text id={id("link")} label="Website or Instagram link" optional error={errors.link}>
              <input id={id("link")} name="link" type="text" inputMode="url" autoComplete="url" spellCheck={false} maxLength={LIMITS.link + 1}
                aria-invalid={errors.link ? true : undefined} aria-describedby={errors.link ? `${id("link")}-error` : undefined}
                onChange={() => clearError("link")} className={field} />
            </Text>
          </div>
          <Text id={id("project")} label="Your project in one or two lines" error={errors.project}>
            <textarea id={id("project")} name="project" rows={4} maxLength={LIMITS.project + 1} required
              aria-invalid={errors.project ? true : undefined} aria-describedby={errors.project ? `${id("project")}-error` : undefined}
              onChange={() => clearError("project")} className={`${field} min-h-32 py-3.5 leading-snug`} />
          </Text>
        </div>
      </Step>

      {/* Honeypot: invisible and unreachable for people; bots fill it in */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website_url" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="border-t border-hairline pt-8">
        {(status === "error" || hasErrors(errors)) && (
          <p role="alert" className="mb-5 font-medium">
            {serverError || "Please check the fields marked below."}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <button type="submit" disabled={status === "sending"} className="btn btn-dark w-full justify-center disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Sending…" : "Request my quote"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="text-[15px] text-muted">I reply within 24 hours with a quote.</p>
        </div>
      </div>
    </form>
  );
}
