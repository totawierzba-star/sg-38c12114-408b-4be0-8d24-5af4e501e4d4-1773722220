import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Experience />
      <Education />
    </main>
  );
}