import { ExampleVideo } from "./ExampleVideo";
import { Section } from "./Section";

export function Examples() {
  return (
    <Section
      id="examples"
      index="04"
      label="POSSIBILITIES"
      kicker="FROM SOURCE TO STORY"
      title="See What We"
      muted="Can Create"
      stack
      intro="From architectural materials to ready-to-use marketing content."
    >
      <ExampleVideo
        videoId="9UN6Djukn7k"
        title="Example of an AI + 3D property video"
        poster="/media/ai-visualisation/video-cover-blender-transition.jpg"
      />
    </Section>
  );
}
