import type { Metadata } from "next"
import Link from "next/link"

const canonical = "https://avinash-shukla1.github.io/Avinash-portfolio/biography/"
const person = {
  "@type": "Person",
  "@id": canonical + "#avinash-shukla",
  name: "Avinash Shukla",
  description: "Full-stack developer and MCA student at LNCT University, Bhopal, India.",
  jobTitle: "Full-stack developer",
  url: canonical,
  sameAs: [
    "https://www.linkedin.com/in/avinash-shukla-66b11823a/",
    "https://github.com/avinash-shukla1",
    "https://frontend-azure-xi-9fum8hsp7s.vercel.app/",
    "https://www.instagram.com/shadow_code_x/",
    "https://x.com/__Avinashshukla",
    "https://www.youtube.com/@avinash_shukla",
    "https://avinash-shukla.hashnode.dev/",
  ],
}

export const metadata: Metadata = {
  title: "Avinash Shukla | Professional Biography",
  description: "Meet Avinash Shukla, a full-stack developer and MCA student in Bhopal, building CoBuddy and Expiry Desk.",
  alternates: { canonical },
  openGraph: { title: "Avinash Shukla | Professional Biography", description: person.description, url: canonical, type: "profile" },
}

export default function BiographyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: person,
      }).replace(/</g, "\\u003c") }} />
      <p className="mb-3 text-sm font-semibold tracking-wide text-primary">PROFESSIONAL BIOGRAPHY</p>
      <h1 className="text-4xl font-bold leading-tight md:text-6xl">Avinash Shukla</h1>
      <p className="mt-4 text-xl text-muted-foreground">Full-stack developer · MCA student · Bhopal, India</p>
      <div className="mt-10 space-y-5 text-base leading-8">
        <p>Avinash Shukla is a full-stack software developer and MCA student at LNCT University, Bhopal, India. He specializes in the MERN stack, React Native and backend API development.</p>
        <p>During his internship at Tourmates in 2025, he contributed to property management workflows, room creation, image uploads, REST API integrations and role-based authentication.</p>
        <p>He is currently building CoBuddy, a multiplatform social-experience booking application, and Expiry Desk, an inventory expiry-management tool. His interests include scalable backend systems, real-time applications, cloud deployment and open-source software development.</p>
        <p>His design was selected among the top 20 in Sheryians Coding School's Seniors vs Juniors Web Development Championship in 2023.</p>
      </div>
      <section className="mt-12 rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-semibold">Projects in development</h2>
        <ul className="mt-4 space-y-4">
          <li><a className="font-semibold text-primary underline" href="https://github.com/CoBuddyHQ">CoBuddy</a><p className="text-muted-foreground">Customer and companion apps for booking public social experiences. Under development and sandbox testing.</p></li>
          <li><a className="font-semibold text-primary underline" href="https://github.com/avinash-shukla1/expiry-desk">Expiry Desk</a><p className="text-muted-foreground">Offline-first stock-batch prototype for small shops.</p></li>
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Profiles and writing</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://www.linkedin.com/in/avinash-shukla-66b11823a/">LinkedIn</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://github.com/avinash-shukla1">GitHub</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://frontend-azure-xi-9fum8hsp7s.vercel.app/">Portfolio</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://www.instagram.com/shadow_code_x/">Instagram</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://x.com/__Avinashshukla">X</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://www.youtube.com/@avinash_shukla">YouTube</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://avinash-shukla.hashnode.dev/">Engineering Journal</a>
          <Link className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground" href="/blog/expiry-desk/">Read the Expiry Desk article</Link>
        </div>
      </section>
      <p className="mt-10 text-sm text-muted-foreground">Personal, self-published professional profile. Not an independent news article.</p>
    </article>
  )
}