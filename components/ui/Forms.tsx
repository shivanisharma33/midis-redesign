"use client";

import { useActionState } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { applyForJob, sendContact, subscribe, unlock, type FormState } from "@/app/actions";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { contactServices } from "@/lib/content";

const Honeypot = () => (
  <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
);

function Status({ state }: { state: FormState }) {
  if (!state) return null;
  return (
    <p role="status" aria-live="polite" className={`text-[15px] ${state.ok ? "text-emerald-600" : "text-accent"}`}>{state.message}</p>
  );
}

/** Footer newsletter: dark pill input with accent submit. */
export function NewsletterForm({ label = "Subscribe" }: { label?: string }) {
  const [state, action, pending] = useActionState(subscribe, null);
  return (
    <form action={action} className="relative w-full" noValidate>
      <Honeypot />
      <div className="flex h-16 items-center rounded-full bg-white/20 p-1.5 pl-6">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" name="email" type="email" required placeholder="Enter your email" className="min-w-0 flex-1 bg-transparent text-[17px] font-medium text-white placeholder:text-white/80 outline-none" />
        <ArrowButton type="submit" disabled={pending} className="h-full">{pending ? "Sending…" : label}</ArrowButton>
      </div>
      <div className="mt-4 min-h-6">{state ? <Status state={state} /> : <p className="text-[15px] text-white/60">No spam. Just great content.</p>}</div>
    </form>
  );
}

/** Blog sidebar subscribe box. */
export function SidebarSubscribe() {
  const [state, action, pending] = useActionState(subscribe, null);
  return (
    <form action={action} className="rounded-2xl bg-cream p-5" noValidate>
      <Honeypot />
      <p className="text-[18px] font-semibold leading-snug">Subscribe to get interesting updates</p>
      <p className="mt-1 text-[14px] text-muted">No spam. Just great content.</p>
      <div className="mt-5 flex h-14 items-center rounded-full bg-[#e3cfa9] p-1.5 pl-5">
        <label htmlFor="sb-email" className="sr-only">Email address</label>
        <input id="sb-email" name="email" type="email" placeholder="Enter your email" className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink/60" />
        <button type="submit" disabled={pending} aria-label="Subscribe" className="grid size-11 cursor-pointer place-items-center rounded-full bg-accent text-white transition-transform hover:rotate-45">
          {pending ? <Loader2 className="size-4 animate-spin" /> : <ArrowUpRight className="size-5" />}
        </button>
      </div>
      <div className="mt-3"><Status state={state} /></div>
    </form>
  );
}

const field = "w-full rounded-full bg-cream px-5 h-12 text-[15px] outline-none ring-accent/40 transition focus:ring-2 placeholder:text-muted";
const Err = ({ msg }: { msg?: string }) => (msg ? <span className="mt-1 block text-[13px] text-accent">{msg}</span> : null);

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, null);
  const e = state?.errors ?? {};
  return (
    <form action={action} className="relative grid gap-5" noValidate>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[15px] font-medium">First Name
          <input name="firstName" autoComplete="given-name" placeholder="First Name" className={`${field} mt-2`} aria-invalid={!!e.firstName} /><Err msg={e.firstName} />
        </label>
        <label className="block text-[15px] font-medium">Last Name
          <input name="lastName" autoComplete="family-name" placeholder="Last Name" className={`${field} mt-2`} />
        </label>
      </div>
      <label className="block text-[15px] font-medium">Email
        <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={`${field} mt-2`} aria-invalid={!!e.email} /><Err msg={e.email} />
      </label>
      <label className="block text-[15px] font-medium">Select Service
        <select name="service" defaultValue={contactServices[0]} className={`${field} mt-2 cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23737373%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_20px_center] bg-no-repeat`}>
          {contactServices.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="block text-[15px] font-medium">Message
        <textarea name="message" rows={5} placeholder="Say something…" className={`${field} mt-2 h-auto resize-y rounded-2xl py-4`} aria-invalid={!!e.message} /><Err msg={e.message} />
      </label>
      <button type="submit" disabled={pending} className="flex h-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white transition-colors hover:bg-accent-deep disabled:opacity-60">
        {pending && <Loader2 className="size-4 animate-spin" />} {pending ? "Sending…" : "Submit"}
      </button>
      <Status state={state} />
    </form>
  );
}

export function ApplyForm({ job }: { job: string }) {
  const [state, action, pending] = useActionState(applyForJob, null);
  const e = state?.errors ?? {};
  return (
    <form action={action} className="grid gap-5" noValidate>
      <Honeypot />
      <input type="hidden" name="job" value={job} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[15px] font-medium">Full Name
          <input name="name" autoComplete="name" placeholder="Your name" className={`${field} mt-2`} /><Err msg={e.name} />
        </label>
        <label className="block text-[15px] font-medium">Email
          <input name="email" type="email" autoComplete="email" placeholder="you@email.com" className={`${field} mt-2`} /><Err msg={e.email} />
        </label>
      </div>
      <label className="block text-[15px] font-medium">Portfolio / LinkedIn URL
        <input name="portfolio" type="url" placeholder="https://" className={`${field} mt-2`} /><Err msg={e.portfolio} />
      </label>
      <label className="block text-[15px] font-medium">Why Starvora?
        <textarea name="note" rows={4} placeholder="A few lines about you…" className={`${field} mt-2 h-auto resize-y rounded-2xl py-4`} />
      </label>
      <ArrowButton type="submit" disabled={pending} className="w-full sm:w-auto">{pending ? "Submitting…" : "Submit Application"}</ArrowButton>
      <Status state={state} />
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(unlock, null);
  return (
    <form action={action} className="mx-auto grid w-full max-w-md gap-4">
      <label htmlFor="pw" className="sr-only">Password</label>
      <input id="pw" name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className={`${field} h-14 bg-white`} />
      <ArrowButton type="submit" disabled={pending} className="w-full">{pending ? "Checking…" : "Submit"}</ArrowButton>
      <Status state={state} />
    </form>
  );
}
