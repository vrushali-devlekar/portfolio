import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Work from "@/components/home/Work";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import Playground from "@/components/home/Playground";
import ContactSection from "@/components/home/ContactSection";
import ErrorBoundary from "@/components/common/ErrorBoundary";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vrushali Devlekar",
    url: "https://vrushali-devlekar.vercel.app",
    jobTitle: "Full-Stack Engineer & Creative Developer",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "WebGL",
      "Go",
      "WebRTC",
      "Systems Architecture",
    ],
    sameAs: [
      "https://github.com/vrushali-devlekar",
      "https://www.linkedin.com/in/vrushali-devlekar/",
      "https://x.com/vrushali_i",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Vrushali Devlekar — Portfolio",
    url: "https://vrushali-devlekar.vercel.app",
    description:
      "Brutalist editorial portfolio and engineering case studies by Vrushali Devlekar.",
    author: {
      "@type": "Person",
      name: "Vrushali Devlekar",
    },
  };

  return (
    <ErrorBoundary>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <SmoothScroll>
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <Work />
          <Services />
          <Testimonials />
          <Playground />
          <ContactSection />
        </main>
        <Footer />
      </SmoothScroll>
    </ErrorBoundary>
  );
}
