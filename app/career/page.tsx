import type { Metadata } from "next";
import { site } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink } from "@/components/ui/ArrowButton";
import { CenterHeading } from "@/components/ui/Heading";
import { ApplyForm } from "@/components/ui/Forms";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Nexora Technologies LLC. Send us your details and portfolio — let's build something amazing together.",
};

export default function CareerPage() {
  return (
    <>
      <PageHero title="Join Us Today!" lead="Let's build something amazing together.">
        <ArrowLink href="#apply">Send Your Details</ArrowLink>
      </PageHero>
      <section id="apply" className="scroll-mt-28 pb-[70px] pt-6 lg:pb-[128px] lg:pt-10">
        <div className="container-x">
          <CenterHeading
            title="Open Positions"
            lead={<>There are no open roles listed right now. Send us your details and portfolio and we&apos;ll be in touch, or email <a href={`mailto:${site.email}`} className="text-accent underline">{site.email}</a>.</>}
          />
          <div data-reveal className="mx-auto mt-12 max-w-[820px] rounded-3xl bg-white p-6 sm:p-10 lg:mt-16">
            <ApplyForm job="General application" />
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
