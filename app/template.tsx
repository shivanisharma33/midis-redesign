import { ScrollAnimations } from "@/components/providers/ScrollAnimations";

/**
 * Re-mounts on every navigation. The animation engine sits after the page so its effect
 * runs only once the page subtree has hydrated (safe to split text / measure).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ScrollAnimations />
    </>
  );
}
