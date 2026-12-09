"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  BUDGETS,
  FOOTAGE,
  LIMITS,
  OTHER,
  SCOPE_OPTIONS,
  SERVICES,
  TIMELINES,
  VIDEO_TYPES,
  hasErrors,
  isScoped,
  normalise,
  validate,
  type QuoteErrors,
} from "@/lib/quote";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1 block min-h-14 w-full border-0 border-b border-hairline bg-transparent px-0 pb-2 pt-3 text-[clamp(18px,1.6vw,22px)] text-ink placeholder:text-muted transition-colors duration-200 hover:border-ink focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)] focus:outline-none aria-[invalid=true]:border-ink aria-[invalid=true]:shadow-[0_1px_0_0_var(--color-ink)]";

const DESCRIPTIONS: Record<string, string> = {
  "Brand identity": "Logo, colour, type, guidelines",
  "Video editing": "Reels, hooks, pacing, captions",
  "Social content": "Carousels, covers, Stories",
  "Print design": "Cards, flyers, banners",
  "Not sure yet": "I'll suggest what fits",
};

/** A selectable card: a real checkbox or radio (visually hidden) with a square marker. */
function Choice({
  type,
  name,
  value,
  checked,
  onChange,
  describedBy,
  desc,
  big,
  className = "",
}: {
  type: "checkbox" | "radio";
  name: string;
  value: string;
  checked: boolean;
  onChange: (on: boolean) => void;
  describedBy?: string;
  desc?: string;
  big?: boolean;
  className?: string;
}) {
  return (
    <label
      className={`group relative flex cursor-pointer items-start gap-4 border border-hairline px-5 transition-colors duration-200 hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink ${big ? "min-h-28 py-5" : "min-h-16 items-center py-4"} ${className}`}
    >
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-describedby={describedBy}
        className="sr-only"
      />
      <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center border border-current ${big ? "mt-0.5" : ""}`}>
        <span className="size-2.5 scale-0 bg-current transition-transform duration-200 group-has-[:checked]:scale-100" />
      </span>
      <span className="min-w-0">
        <span className="block text-[18px] leading-snug font-medium tracking-[-0.01em]">{value}</span>
        {desc && <span className="mt-1 block text-[15px] leading-snug text-muted group-has-[:checked]:text-muted-dark">{desc}</span>}
      </span>
    </label>
  );
}

/** One numbered step: "01" label, a legend and its content. */
function Step({ n, title, hint, error, errorId, done, children }: { n: string; title: string; hint?: string; error?: string; errorId: string; done?: boolean; children: ReactNode }) {
  return (
    <fieldset className="m-0 grid min-w-0 gap-x-(--g) gap-y-6 border-0 border-t border-hairline p-0 pt-8 pb-14 sm:grid-cols-[88px_minmax(0,1fr)]">
      <div aria-hidden="true" className="max-sm:flex max-sm:items-center max-sm:gap-3">
        <span className={`text-[15px] font-medium tracking-[0.04em] tabular-nums transition-colors duration-300 ${done ? "text-ink" : "text-muted"}`}>{n}</span>
        <span className={`block h-0.5 w-8 transition-colors duration-300 sm:mt-3 ${done ? "bg-ink" : "bg-hairline"}`} />
      </div>
      <div className="min-w-0">
        <legend className="float-left w-full p-0 text-[clamp(26px,2.8vw,38px)] leading-tight font-medium tracking-[-0.025em]">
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
  const [scopeOther, setScopeOther] = useState<Record<string, string>>({});
  const [videoType, setVideoType] = useState("");
  const [footage, setFootage] = useState("");
  const [timeline, setTimeline] = useState("");
  // Earliest deadline offered (today, in the visitor's own time zone). Only used once a timeline is picked.
  const [today] = useState(() => new Date(Date.now() - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 10));
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [filled, setFilled] = useState(false);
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
      scopeOther,
      videoType,
      footage,
      timeline,
      deadline: fd.get("deadline"),
      budget,
      name: fd.get("name"),
      email: fd.get("email"),
      business: fd.get("business"),
      link: fd.get("link"),
      inspiration: fd.get("inspiration"),
      contact: fd.get("contact"),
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
        ["videoType", `[name="video-type"]`],
        ["footage", `[name="footage"]`],
        ["timeline", `[name="timeline"]`],
        ["deadline", `[name="deadline"]`],
        ["budget", `[name="budget"]`],
        ["name", `[name="name"]`],
        ["email", `[name="email"]`],
        ["business", `[name="business"]`],
        ["link", `[name="link"]`],
        ["contact", `[name="contact"]`],
        ["inspiration", `[name="inspiration"]`],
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
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={(e) => {
        // Marks step 05 as done once the about-you fields are valid
        const fd = new FormData(e.currentTarget);
        const v = validate(
          normalise({ name: fd.get("name"), email: fd.get("email"), business: fd.get("business"), link: fd.get("link"), project: fd.get("project") }),
        );
        setFilled(!v.name && !v.email && !v.business && !v.link && !v.project);
      }}
      noValidate
      aria-label="Request a quote"
    >
      {/* 01 */}
      <Step n="01" done={services.length > 0} title="What do you need?" hint="Choose all that apply." error={errors.services} errorId={id("services-error")}>
        <div className="grid gap-3 sm:grid-cols-2">
          {SERVICES.map((sv) => (
            <Choice
              key={sv}
              type="checkbox"
              name="services"
              value={sv}
              big
              className={sv === "Not sure yet" ? "sm:col-span-2" : ""}
              desc={DESCRIPTIONS[sv]}
              checked={services.includes(sv)}
              onChange={(on) => toggleService(sv, on)}
              describedBy={errors.services ? id("services-error") : undefined}
            />
          ))}
        </div>
      </Step>

      {/* 02 */}
      <Step n="02" done={scoped.length > 0 && scoped.every((x) => !!scope[x]) && (!services.includes("Video editing") || (!!videoType && !!footage))} title="Scope" hint={scoped.length ? "One choice for each service. Pick Other / custom if none fit." : undefined} error={errors.scope} errorId={id("scope-error")}>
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
                      <Choice
                        key={o}
                        type="radio"
                        name={`scope-${s}`}
                        value={o}
                        checked={scope[s] === o}
                        onChange={() => {
                          setScope((cur) => ({ ...cur, [s]: o }));
                          setErrors((e) => ({ ...e, scope: undefined, scopeMissing: e.scopeMissing?.filter((x) => x !== s) }));
                        }}
                        describedBy={errors.scope ? id("scope-error") : undefined}
                      />
                    ))}
                  </div>
                  {scope[s] === OTHER && (
                    <div className="mt-4">
                      <Text id={id(`other-${s.toLowerCase().replace(/\s+/g, "-")}`)} label="Describe it in a line" optional>
                        <input
                          id={id(`other-${s.toLowerCase().replace(/\s+/g, "-")}`)}
                          type="text"
                          maxLength={LIMITS.other}
                          value={scopeOther[s] ?? ""}
                          onChange={(e) => setScopeOther((cur) => ({ ...cur, [s]: e.target.value }))}
                          className={field}
                        />
                      </Text>
                    </div>
                  )}
                  {s === "Video editing" && (
                    <div className="mt-8 grid gap-8">
                      <div role="radiogroup" aria-label="Type of video" aria-describedby={errors.videoType ? id("videotype-error") : undefined}>
                        <p className="mono mb-3 text-muted">Type of video</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {VIDEO_TYPES.map((t) => (
                            <Choice
                              key={t}
                              type="radio"
                              name="video-type"
                              value={t}
                              checked={videoType === t}
                              onChange={() => {
                                setVideoType(t);
                                clearError("videoType");
                              }}
                            />
                          ))}
                        </div>
                        {errors.videoType && (
                          <p id={id("videotype-error")} role="alert" className="mt-3 text-[15px] font-medium">
                            <span aria-hidden="true">↳ </span>
                            {errors.videoType}
                          </p>
                        )}
                      </div>
                      <div role="radiogroup" aria-label="Is your footage ready?" aria-describedby={errors.footage ? id("footage-error") : undefined}>
                        <p className="mono mb-3 text-muted">Is your footage ready?</p>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {FOOTAGE.map((f) => (
                            <Choice
                              key={f}
                              type="radio"
                              name="footage"
                              value={f}
                              checked={footage === f}
                              onChange={() => {
                                setFootage(f);
                                clearError("footage");
                              }}
                            />
                          ))}
                        </div>
                        {errors.footage && (
                          <p id={id("footage-error")} role="alert" className="mt-3 text-[15px] font-medium">
                            <span aria-hidden="true">↳ </span>
                            {errors.footage}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Step>

      {/* 03 */}
      <Step n="03" done={!!timeline} title="Timeline" error={errors.timeline} errorId={id("timeline-error")}>
        <div role="radiogroup" aria-label="Timeline" className="grid gap-3 sm:grid-cols-3">
          {TIMELINES.map((t) => (
            <Choice
              key={t}
              type="radio"
              name="timeline"
              value={t}
              checked={timeline === t}
              onChange={() => {
                setTimeline(t);
                clearError("timeline");
              }}
              describedBy={errors.timeline ? id("timeline-error") : undefined}
            />
          ))}
        </div>
        {timeline && (
          <div className="mt-8 max-w-sm">
            <Text id={id("deadline")} label="Deadline" optional error={errors.deadline}>
              <input
                id={id("deadline")}
                name="deadline"
                type="date"
                min={today}
                aria-invalid={errors.deadline ? true : undefined}
                aria-describedby={errors.deadline ? `${id("deadline")}-error` : undefined}
                onChange={() => clearError("deadline")}
                className={field}
              />
            </Text>
          </div>
        )}
      </Step>

      {/* 04 */}
      <Step n="04" done={!!budget} title="Budget range" hint="In USD. A rough range is fine." error={errors.budget} errorId={id("budget-error")}>
        <div role="radiogroup" aria-label="Budget range in USD" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {BUDGETS.map((b) => (
            <Choice
              key={b}
              type="radio"
              name="budget"
              value={b}
              checked={budget === b}
              onChange={() => {
                setBudget(b);
                clearError("budget");
              }}
              describedBy={errors.budget ? id("budget-error") : undefined}
            />
          ))}
        </div>
      </Step>

      {/* 05 */}
      <Step n="05" done={filled} title="About you" errorId={id("about-error")}>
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
          <div className="grid gap-6 sm:grid-cols-2">
            <Text id={id("contact")} label="WhatsApp or best way to reach you" optional error={errors.contact}>
              <input id={id("contact")} name="contact" type="text" autoComplete="tel" maxLength={LIMITS.contact + 1}
                aria-invalid={errors.contact ? true : undefined} aria-describedby={errors.contact ? `${id("contact")}-error` : undefined}
                onChange={() => clearError("contact")} className={field} />
            </Text>
            <Text id={id("inspiration")} label="Links to work you like" optional error={errors.inspiration}>
              <input id={id("inspiration")} name="inspiration" type="text" inputMode="url" spellCheck={false} maxLength={LIMITS.inspiration + 1}
                aria-invalid={errors.inspiration ? true : undefined} aria-describedby={errors.inspiration ? `${id("inspiration")}-error` : undefined}
                onChange={() => clearError("inspiration")} className={field} />
            </Text>
          </div>
          <Text id={id("project")} label="Your project in one or two lines" error={errors.project}>
            <textarea id={id("project")} name="project" rows={4} maxLength={LIMITS.project + 1} required
              aria-invalid={errors.project ? true : undefined} aria-describedby={errors.project ? `${id("project")}-error` : undefined}
              onChange={() => clearError("project")} className={`${field} min-h-28 resize-y leading-snug`} />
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
          <button type="submit" disabled={status === "sending"} className="btn btn-dark min-h-14 w-full justify-center px-8 text-[17px] disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Sending…" : "Request my quote"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="text-[15px] text-muted">I reply within 24 hours with a quote.</p>
        </div>
        <p className="mt-5 text-[15px] text-muted">Your details are only used to reply to this request.</p>
      </div>
    </form>
  );
}
