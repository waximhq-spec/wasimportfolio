"use client";

import { useId, useState, type FormEvent } from "react";
import { leadForm, site } from "@/content/site";
import { ArrowUpRight } from "./icons";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Short lead form for the hero: work email (required) and an optional service choice.
 * Posts to FormSubmit, which emails each submission to `site.email`.
 */
export function LeadForm({ className }: { className?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real people never see or fill this field
    if (data.get("_honey")) return;

    setStatus("sending");
    try {
      const res = await fetch(leadForm.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          need: data.get("need") || "Not specified",
          _replyto: data.get("email"),
          _subject: leadForm.subject,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(json.success) === "false") throw new Error("Send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className={`rounded-sm bg-white p-5 ${className ?? ""}`} role="status">
        <span className="mono flex items-center gap-2.5 text-obsidian">
          <span aria-hidden="true" className="size-2 rounded-full bg-obsidian" />
          Received
        </span>
        <p className="mt-2 text-obsidian">{leadForm.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`@container rounded-sm bg-white p-4 sm:p-5 ${className ?? ""}`}>
      <p className="mb-3 hidden font-display text-lg leading-tight font-medium text-obsidian sm:block">
        {leadForm.label}
      </p>

      <label htmlFor={`${id}-email`} className="mono mb-1.5 block text-ink-soft">
        <span className="sm:hidden">{leadForm.label} · </span>
        {leadForm.emailLabel}
      </label>
      <div className="flex gap-2">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          placeholder={leadForm.emailPlaceholder}
          className="min-h-12 min-w-0 flex-1 rounded-xs border border-ink-soft bg-off-white px-3.5 text-base text-obsidian placeholder:text-ink-soft focus:border-obsidian focus:outline-2 focus:outline-offset-2 focus:outline-obsidian"
        />
        <button
          type="submit"
          className="btn btn-dark shrink-0 justify-center px-4 sm:px-5"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            "Sending…"
          ) : (
            <>
              <span className="sm:hidden">{leadForm.submitShort}</span>
              <span className="hidden sm:inline">{leadForm.submit}</span>
            </>
          )}
          <ArrowUpRight />
        </button>
      </div>

      <fieldset className="m-0 mt-3 min-w-0 border-0 p-0">
        <legend className="mono mb-1.5 text-ink-soft">
          {leadForm.needLabel} <span className="normal-case">(optional)</span>
        </legend>
        <div className="relative -mx-4 flex gap-1.5 overflow-x-auto px-4 py-0.5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {leadForm.needs.map((need) => (
            <label key={need} className="relative shrink-0 cursor-pointer whitespace-nowrap">
              <input type="radio" name="need" value={need} className="peer sr-only" />
              <span className="flex min-h-11 items-center rounded-xs border border-ink-soft/70 px-2.5 text-sm text-obsidian transition-colors hover:border-obsidian peer-checked:border-obsidian peer-checked:bg-obsidian peer-checked:text-off-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-obsidian">
                {need}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot, hidden from people and assistive tech */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <p className="mt-3 text-sm text-ink-soft" aria-live="polite">
        {status === "error" ? (
          <>
            {leadForm.error}{" "}
            <a href={`mailto:${site.email}`} className="text-obsidian underline">
              {site.email}
            </a>
            .
          </>
        ) : (
          leadForm.note
        )}
      </p>
    </form>
  );
}
