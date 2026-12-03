import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { PasswordForm } from "@/components/ui/Forms";

export const metadata: Metadata = { title: "Protected Page", robots: { index: false } };

export default function PasswordPage() {
  return (
    <section className="grid min-h-[70vh] place-items-center py-20">
      <div className="container-x text-center">
        <span data-reveal className="mx-auto grid size-16 place-items-center rounded-2xl bg-accent text-white"><Lock className="size-7" /></span>
        <h1 data-split className="mt-8 text-[clamp(36px,4.4vw,64px)] font-semibold tracking-[-0.02em]">Protected Page</h1>
        <p data-reveal className="lead mx-auto mt-4 max-w-[420px]">This page is password protected. Enter the password to continue.</p>
        <div data-reveal className="mt-10"><PasswordForm /></div>
      </div>
    </section>
  );
}
