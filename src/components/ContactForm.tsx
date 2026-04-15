"use client";

import { useState } from "react";

const initial = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "ارسال ناموفق بود.");
        return;
      }
      setStatus("ok");
      setForm(initial);
    } catch {
      setStatus("error");
      setErrorMessage("ارتباط با سرور برقرار نشد.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="hidden" aria-hidden>
        <label htmlFor="website">وب‌سایت</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          className="w-full rounded-lg border border-slate-200"
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-800">
          نام و نام خانوادگی
        </label>
        <input
          id="name"
          name="name"
          required
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-800">
          ایمیل
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-800">
          تلفن همراه (اختیاری)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
        />
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-slate-800">
          سازمان (اختیاری)
        </label>
        <input
          id="company"
          name="company"
          value={form.company}
          onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-800">
          پیام
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-teal-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 disabled:opacity-60"
      >
        {status === "sending" ? "در حال ارسال…" : "ارسال پیام"}
      </button>

      {status === "ok" ? (
        <p className="text-sm font-medium text-teal-800" role="status">
          پیام شما ثبت شد. همکاران ما در اولین فرصت پاسخ می‌دهند.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm font-medium text-red-700" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
