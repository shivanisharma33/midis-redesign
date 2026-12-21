"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type FormState = { ok: boolean; message: string; errors?: Record<string, string> } | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

/**
 * Delivery hook. Submissions are validated server-side and logged; connect an email
 * provider or CRM here (e.g. Resend, Postmark, HubSpot) by setting FORM_WEBHOOK_URL.
 */
async function deliver(kind: string, payload: Record<string, string>) {
  const url = process.env.FORM_WEBHOOK_URL;
  if (url) {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, ...payload }) });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } else {
    console.info(`[starvora:${kind}]`, payload);
  }
}

export async function subscribe(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email");
  if (str(fd, "company_website")) return { ok: true, message: "Thanks — you're subscribed!" }; // honeypot
  if (!EMAIL.test(email)) return { ok: false, message: "Please enter a valid email address." };
  try { await deliver("newsletter", { email }); } catch { return { ok: false, message: "Unable to subscribe right now. Please try again." }; }
  return { ok: true, message: "Thanks — you're subscribed!" };
}

export async function sendContact(_: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "company_website")) return { ok: true, message: "Message sent successfully!" };
  const data = { firstName: str(fd, "firstName"), lastName: str(fd, "lastName"), email: str(fd, "email"), service: str(fd, "service"), message: str(fd, "message") };
  const errors: Record<string, string> = {};
  if (!data.firstName) errors.firstName = "First name is required";
  if (!EMAIL.test(data.email)) errors.email = "Enter a valid email";
  if (data.message.length < 10) errors.message = "Tell us a little more (10+ characters)";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors };
  try { await deliver("contact", data); } catch { return { ok: false, message: "Unable to send your message. Please try again." }; }
  return { ok: true, message: "Message sent successfully! We'll reply within one business day." };
}

export async function applyForJob(_: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "company_website")) return { ok: true, message: "Application received." };
  const data = { job: str(fd, "job"), name: str(fd, "name"), email: str(fd, "email"), portfolio: str(fd, "portfolio"), note: str(fd, "note") };
  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Name is required";
  if (!EMAIL.test(data.email)) errors.email = "Enter a valid email";
  if (data.portfolio && !/^https?:\/\//.test(data.portfolio)) errors.portfolio = "Use a full URL (https://…)";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors };
  try { await deliver("application", data); } catch { return { ok: false, message: "Unable to submit right now. Please try again." }; }
  return { ok: true, message: "Application received! Our team will be in touch soon." };
}

export async function unlock(_: FormState, fd: FormData): Promise<FormState> {
  const expected = process.env.SITE_PASSWORD ?? "nexora";
  if (str(fd, "password") !== expected) return { ok: false, message: "Incorrect password. Please try again." };
  (await cookies()).set("nexora_access", "1", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 });
  redirect("/");
}
