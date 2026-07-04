"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { site, services } from "@config/site";

type Status = "idle" | "submitting" | "success" | "error";

const budgets = [
  "Not sure yet",
  "< ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000+",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const sheetsUrl = process.env.NEXT_PUBLIC_SHEETS_URL;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot — bots fill this hidden field; humans never see it.
    if ((fd.get("botcheck") as string)?.length) return;

    const payload = {
      name: (fd.get("name") as string) || "",
      email: (fd.get("email") as string) || "",
      phone: (fd.get("phone") as string) || "",
      service: (fd.get("service") as string) || "",
      budget: (fd.get("budget") as string) || "",
      message: (fd.get("message") as string) || "",
      submittedAt: new Date().toISOString(),
    };

    setStatus("submitting");
    setErrorMsg("");

    try {
      const tasks: Promise<unknown>[] = [];

      // 1) Web3Forms → email inbox
      if (web3Key) {
        tasks.push(
          fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: web3Key,
              subject: `New enquiry from ${payload.name} — ${site.name}`,
              from_name: site.name,
              ...payload,
            }),
          }).then(async (r) => {
            if (!r.ok) throw new Error("Email service failed");
            const data = await r.json();
            if (!data.success) throw new Error(data.message || "Email failed");
          })
        );
      }

      // 2) Google Apps Script → Google Sheet (fire-and-forget; no-cors)
      if (sheetsUrl) {
        tasks.push(
          fetch(sheetsUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          }).catch(() => {
            // Sheet logging is best-effort; don't fail the whole submission.
          })
        );
      }

      if (tasks.length === 0) {
        throw new Error(
          "Form is not configured yet. Add NEXT_PUBLIC_WEB3FORMS_KEY to your environment."
        );
      }

      await Promise.all(tasks);
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <CheckCircle2 className="text-emerald-600" size={48} />
        <h3 className="mt-4 text-xl font-semibold text-neutral-900">
          Thanks — we&apos;ve got it!
        </h3>
        <p className="mt-2 max-w-sm text-neutral-600">
          Your message is on its way. We&apos;ll get back to you within one
          business day. In the meantime, feel free to email us at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-emerald-700 underline"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-ghost mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";
  const labelClass = "mb-1.5 block text-sm font-medium text-neutral-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name <span className="text-brand-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-brand-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 ..."
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>
            Service you&apos;re interested in
          </label>
          <select id="service" name="service" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other / Not sure">Other / Not sure</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className={labelClass}>
          Estimated budget
        </label>
        <select id="budget" name="budget" className={inputClass} defaultValue="">
          <option value="" disabled>
            Select a range
          </option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell us about your project <span className="text-brand-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="What are you looking to build? Share as much or as little as you like."
          className={`${inputClass} resize-none`}
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send size={17} />
          </>
        )}
      </button>

      <p className="text-center text-xs text-neutral-500">
        We respect your privacy. Your details are only used to respond to your
        enquiry.
      </p>
    </form>
  );
}
