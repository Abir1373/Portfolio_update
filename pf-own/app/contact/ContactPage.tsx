"use client";

import Link from "next/link";
import Swal from "sweetalert2";
import { useState, type SubmitEvent } from "react";

const CONTACT_EMAIL = "abirm3188@gmail.com";
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:5000"
).replace(/\/+$/, "");

const inputClass =
  "h-[46px] w-full rounded-lg border border-[#292929] bg-[#101010] px-3 text-sm text-[#f5f5f5] outline-none placeholder:text-[#777] focus:border-[#ffb900] focus:ring-4 focus:ring-[#ffb900]/10";
const labelClass = "mb-5 flex flex-col gap-2 text-xs text-[#c7c7c7]";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ?? `Contact request failed (${response.status})`,
        );
      }

      form.reset();
      setStatus("success");

      await Swal.fire({
        title: "Message sent!",
        text: "Thanks for reaching out. I’ll get back to you soon.",
        icon: "success",
        background: "#101010",
        color: "#f5f5f5",
        confirmButtonColor: "#ffb900",
        confirmButtonText: "Done",
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_85%_18%,rgba(255,185,0,0.09),transparent_32%),radial-gradient(#ffffff0b_1px,transparent_1px),#090909] bg-[length:auto,34px_34px,auto] px-5 py-6 text-[#f5f5f5] sm:px-8 sm:py-8">
      <div className="mx-auto w-full max-w-[1120px]">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Back to home"
            className="text-sm text-[#d6d6d6] transition hover:text-[#ffb900]"
          >
            <span className="mr-2 text-[#ffb900]" aria-hidden="true">
              ←
            </span>
            Back to home
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#5b4300] bg-[#11100b] px-3 py-2 text-[10px] text-[#ffb900] sm:px-4 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#ffb900] shadow-[0_0_10px_#ffb90088]" />
            Available for opportunities
          </span>
        </header>

        <section className="py-16 sm:py-20" aria-labelledby="contact-title">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5b4300] bg-[#11100b] px-4 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#ffb900]">
            <span aria-hidden="true">✉</span> GET IN TOUCH
          </p>
          <h1
            id="contact-title"
            className="m-0 max-w-3xl text-[clamp(44px,7vw,76px)] font-bold leading-[0.98] tracking-[-0.06em]"
          >
            Let’s make something
            <br />
            <span className="text-[#ffb900]">meaningful.</span>
          </h1>
          <p className="mt-6 max-w-[500px] text-[15px] leading-7 text-[#b7b7b7]">
            Have a project in mind, a question, or just want to say hello? Send
            me a note and I’ll get back to you.
          </p>
        </section>

        <section
          className="grid gap-8 border-t border-[#282828] py-8 sm:gap-12 lg:grid-cols-[0.82fr_1.45fr] lg:gap-20 lg:py-10"
          aria-label="Contact details and message form"
        >
          <aside>
            <p className="mb-4 text-[10px] font-bold tracking-[0.16em] text-[#9a9a9a]">
              CONTACT DETAILS
            </p>
            <a
              className="inline-flex items-center gap-3 text-base text-white transition hover:text-[#ffb900] sm:text-lg"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
              <span className="text-[#ffb900]" aria-hidden="true">
                ↗
              </span>
            </a>
            <p className="mt-2 text-xs leading-relaxed text-[#858585]">
              Usually replies within 1–2 business days.
            </p>

            <div className="my-8 h-px bg-[#282828]" />
            <p className="mb-4 text-[10px] font-bold tracking-[0.16em] text-[#9a9a9a]">
              ELSEWHERE
            </p>
            <div className="flex max-w-44 flex-col gap-3 text-sm">
              <a
                className="flex justify-between text-[#d0d0d0] transition hover:text-[#ffb900]"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span className="text-[#ffb900]">↗</span>
              </a>
              <a
                className="flex justify-between text-[#d0d0d0] transition hover:text-[#ffb900]"
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span className="text-[#ffb900]">↗</span>
              </a>
            </div>

            <div className="mt-9 flex gap-3 rounded-xl border border-[#292929] bg-[#101010]/90 p-4">
              <span className="text-lg text-[#ffb900]" aria-hidden="true">
                ✳
              </span>
              <p className="m-0 text-xs leading-relaxed text-[#a7a7a7]">
                Good things start with a conversation. Tell me what you’re
                working on.
              </p>
            </div>
          </aside>

          <form
            className="rounded-2xl border border-[#292929] bg-[#0c0c0c]/95 p-5 shadow-[0_20px_70px_#0008] sm:p-7"
            onSubmit={handleSubmit}
          >
            <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="m-0 text-xl font-semibold text-white">
                Send a message
              </h2>
              <span className="text-[10px] text-[#858585]">
                Fields marked * are required
              </span>
            </div>

            <div className="grid gap-0 sm:grid-cols-2 sm:gap-4">
              <label className={labelClass}>
                <span>
                  Your name <b className="font-semibold text-[#ffb900]">*</b>
                </span>
                <input
                  className={inputClass}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  maxLength={100}
                  required
                />
              </label>
              <label className={labelClass}>
                <span>
                  Email address{" "}
                  <b className="font-semibold text-[#ffb900]">*</b>
                </span>
                <input
                  className={inputClass}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  maxLength={254}
                  required
                />
              </label>
            </div>

            <label className={labelClass}>
              <span>Subject</span>
              <input
                className={inputClass}
                name="subject"
                type="text"
                placeholder="What would you like to discuss?"
                maxLength={150}
              />
            </label>

            <label className={labelClass}>
              <span>
                Your message <b className="font-semibold text-[#ffb900]">*</b>
              </span>
              <textarea
                className="min-h-36 w-full resize-y rounded-lg border border-[#292929] bg-[#101010] px-3 py-3 text-sm leading-relaxed text-[#f5f5f5] outline-none placeholder:text-[#777] focus:border-[#ffb900] focus:ring-4 focus:ring-[#ffb900]/10"
                name="message"
                rows={5}
                maxLength={10000}
                placeholder="A little about your project or idea…"
                required
              />
            </label>

            <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p
                className="m-0 text-[10px] leading-relaxed text-[#929292]"
                aria-live="polite"
              >
                {status === "success" &&
                  "Message sent — thanks for reaching out."}
                {status === "error" &&
                  "Could not send your message. Please try again."}
                {status === "sending" && "Sending your message…"}
                {status === "idle" &&
                  "Your message will be sent securely through this site."}
              </p>
              <button
                className="w-full rounded-lg bg-[#ffb900] px-5 py-3 text-sm font-bold text-black shadow-[0_8px_28px_#ffb90022] transition hover:-translate-y-px hover:bg-[#ffc52e] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <span className="ml-3" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>
          </form>
        </section>

        <footer className="flex items-center justify-between border-t border-[#282828] pt-4 text-[10px] text-[#777]">
          <span>© {new Date().getFullYear()} — Thanks for stopping by.</span>
          <a
            className="text-[#b5b5b5] transition hover:text-[#ffb900]"
            href="#contact-title"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </main>
  );
}
