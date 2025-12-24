import Hero from "../components/story/Hero";
import ChapterSection from "../components/story/ChapterSection";
import { chapters } from "../data/chapters";

export default function Home() {
  return (
    <>
      <Hero />
      {chapters.map((c) => (
        <ChapterSection
          key={c.id}
          id={c.id}
          chapter={c.chapter}
          label={c.label}
          locked={c.locked}
        />
      ))}
      {/* Later:
        <Timeline />
        <QuizPreview />
        etc...
      */}
    </>
  );
}
