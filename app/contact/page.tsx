"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your inquiry.");

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to send your inquiry.");
    }
  }

  return (
    <main className="shell pb-28 pt-36">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-clay">Begin your project</p>
          <h1 className="mt-5 font-serif text-7xl leading-[.88] md:text-9xl">Let&apos;s make something lasting.</h1>
          <p className="mt-10 max-w-md leading-7 text-ink/65">
            Tell us a little about your space, your ideas and where you are in the process. We&apos;ll be in touch to arrange a conversation.
          </p>
          <div className="mt-12 text-sm">
            <p className="eyebrow text-ink/50">Owner</p>
            <p className="mt-2">Naresh Nayak</p>
            <p className="mt-6 eyebrow text-ink/50">Email</p>
            <p className="mt-2">banothbanothsathish@gmail.com</p>
            <p className="mt-6 eyebrow text-ink/50">Phone</p>
            <a href="tel:+917569595594" className="mt-2 inline-block hover:text-clay">+91 75695 95594</a>
          </div>
        </div>

        <form onSubmit={submit} className="lg:col-span-6 lg:col-start-7">
          {status === "success" ? (
            <div className="border-y border-black/20 py-20">
              <p className="eyebrow text-clay">Thank you</p>
              <h2 className="mt-5 font-serif text-5xl">Your inquiry has been sent.</h2>
              <p className="mt-5 leading-7 text-ink/65">Naresh Nayak will be able to review your message.</p>
              <button type="button" onClick={() => setStatus("idle")} className="button-secondary mt-10">Send another</button>
            </div>
          ) : (
            <div className="space-y-8">
              {[["name", "Name", "Your name"], ["email", "Email", "you@example.com"], ["phone", "Phone", "+91"], ["project", "Project type", "Residential / Commercial"]].map(([n, l, p]) => (
                <label key={n} className="block">
                  <span className="eyebrow">{l}</span>
                  <input required={n !== "phone"} name={n} placeholder={p} className="field" />
                </label>
              ))}
              <label className="block">
                <span className="eyebrow">Tell us about it</span>
                <textarea required minLength={20} name="message" rows={5} placeholder="What are you hoping to create?" className="field resize-none" />
              </label>

              {status === "error" && <p className="text-sm text-red-700">{error}</p>}

              <button disabled={status === "sending"} className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send inquiry"}
              </button>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
