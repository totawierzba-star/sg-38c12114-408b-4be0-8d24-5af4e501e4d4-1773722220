import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <>
      <SEO
        title="Piotr Wierzba - Digital Marketing Expert & SEM Leader"
        description="Digital Marketing Expert with 10+ years of experience in SEM, paid search, SEO, and analytics. Available for new opportunities."
        image="/1000010803.jpg"
      />
      <main className="min-h-screen">
        <Hero />
        <Experience />
      </main>
    </>
  );
}