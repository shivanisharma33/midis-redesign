import type { Metadata } from "next";
import { WorkStack } from "@/components/sections/WorkStack";
import { PageHero } from "@/components/sections/PageHero";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Work",
  description: "A curated selection of MIDIS' most impactful projects, where strategy meets creativity to drive measurable results.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero title="Showcasing Our Best Works & Impact" lead="A curated selection of our most impactful projects, where strategy meets creativity to drive measurable results." />
      <WorkStack heading={false} />
      <Cta title="Ready to Start Your Own Story?" lead="Tell us where you are now and where you want to go. We'll help you design the path — from first experiment to scaled impact." />
    </>
  );
}
