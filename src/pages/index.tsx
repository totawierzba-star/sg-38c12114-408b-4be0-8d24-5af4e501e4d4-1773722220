import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Portfolio } from "@/components/Portfolio";
import { Education } from "@/components/Education";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Experience />
        <Education />
        <Portfolio />
      </main>
    </>
  );
}