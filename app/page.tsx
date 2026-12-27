import Link from "next/link"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import ExperienceSection from "@/components/experience-section"
import ContactSection from "@/components/contact-section"
import CertificatesSection from "@/components/certificates-section"

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificatesSection />
      <section className="w-full px-5 py-12 md:py-16" aria-labelledby="writing-heading">
        <div className="mx-auto max-w-3xl rounded-2xl border bg-card p-6 md:p-8">
          <h2 id="writing-heading" className="text-2xl font-bold">Biography &amp; Engineering Journal</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">Read my professional background and the thinking behind the projects I build.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="rounded-lg border px-4 py-2 hover:bg-muted" href="/biography/">Professional biography</Link>
            <Link className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground" href="/blog/expiry-desk/">Why I built Expiry Desk</Link>
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  )
}
