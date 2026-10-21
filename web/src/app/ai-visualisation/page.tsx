import type { Metadata } from "next";

import { Approach } from "@/components/ai-visualisation/Approach";
import { Challenge } from "@/components/ai-visualisation/Challenge";
import { Examples } from "@/components/ai-visualisation/Examples";
import { Hero } from "@/components/ai-visualisation/Hero";
import { Process } from "@/components/ai-visualisation/Process";
import { Contact } from "@/components/home/Contact";
import { PageTransition } from "@/components/site/PageTransition";
import { pageMetadata } from "@/lib/metadata";
import { sanityFetch } from "@/sanity/live";
import { SETTINGS_QUERY } from "@/sanity/queries";

// A landing page for direct outreach: it stays out of search results, the sitemap and the nav.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "AI + 3D Visual Production for Property",
    description:
      "Realistic property visuals, additional camera angles and cinematic videos created from your architectural plans, renders and 3D models.",
    path: "/ai-visualisation",
  }),
  robots: { index: false, follow: false },
};

const CONTACT = {
  title: "Tell us about your property project",
  lede: "Get a quote for 3D property visuals and short videos. Share your goal and timeline, and we’ll come back with ideas and next steps.",
};

export default async function AiVisualisationPage() {
  const { data: settings } = await sanityFetch({ query: SETTINGS_QUERY });

  return (
    <PageTransition>
      <main>
        <Hero />
        <Challenge />
        <Approach />
        <Process />
        <Examples />
        <Contact contact={CONTACT} settings={settings} />
      </main>
    </PageTransition>
  );
}
