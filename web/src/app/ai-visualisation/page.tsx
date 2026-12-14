import type { Metadata } from "next";

import { Approach } from "@/components/ai-visualisation/Approach";
import { Challenge } from "@/components/ai-visualisation/Challenge";
import { Examples } from "@/components/ai-visualisation/Examples";
import { Hero } from "@/components/ai-visualisation/Hero";
import { Process } from "@/components/ai-visualisation/Process";
import { Contact } from "@/components/home/Contact";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, breadcrumbList, organizationId, websiteId } from "@/lib/structured-data";
import { sanityFetch } from "@/sanity/live";
import { SETTINGS_QUERY } from "@/sanity/queries";

export const revalidate = 60;

const PAGE_TITLE = "AI + 3D Visual Production for Property";
const PAGE_DESCRIPTION =
  "Realistic property visuals, additional camera angles and cinematic videos created from your architectural plans, renders and 3D models.";

export const metadata: Metadata = pageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/ai-visualisation",
});

const CONTACT = {
  title: "Tell us about your property project",
  lede: "Get a quote for 3D property visuals and short videos. Share your goal and timeline, and we’ll come back with ideas and next steps.",
};

export default async function AiVisualisationPage() {
  const { data: settings } = await sanityFetch({ query: SETTINGS_QUERY });

  return (
    <PageTransition>
      <main>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": `${absoluteUrl("/ai-visualisation")}#service`,
                name: PAGE_TITLE,
                description: PAGE_DESCRIPTION,
                url: absoluteUrl("/ai-visualisation"),
                provider: { "@id": organizationId },
                isPartOf: { "@id": websiteId },
              },
              breadcrumbList([
                { name: "Home", path: "/" },
                { name: "AI + 3D Visual Production", path: "/ai-visualisation" },
              ]),
            ],
          }}
        />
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
