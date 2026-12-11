import type { Metadata } from "next";
import { WorkStack } from "@/components/sections/WorkStack";
import { PageHero } from "@/components/sections/PageHero";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Work",
  description: "Business websites, e-commerce stores, web applications and redesigns — the work Nexora Technologies LLC designs and develops.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero title="What We Design & Develop" lead="Business websites, online stores, custom web apps and redesigns — built to look premium and perform." />
      <WorkStack heading={false} />
      <Cta title="Ready to Start Your Own Story?" lead="Tell us where you are now and where you want to go. We'll design and build the website that gets you there." />
    </>
  );
}
