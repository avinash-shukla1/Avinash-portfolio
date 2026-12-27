import type { Metadata } from "next"
import Link from "next/link"

const title = "Why I Built Expiry Desk: Helping Small Shops Track Expiring Stock"
const description = "Avinash Shukla explains the design of an offline-first bilingual inventory prototype and the difference between FIFO and FEFO."
const canonical = "https://avinash-shukla1.github.io/Avinash-portfolio/blog/expiry-desk/"

export const metadata: Metadata = {
  title: title + " | Avinash Shukla",
  description,
  alternates: { canonical },
  openGraph: { title, description, type: "article", url: canonical },
}

export default function ExpiryDeskArticle() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description,
        url: canonical, datePublished: "2026-12-27",
        author: { "@type": "Person", name: "Avinash Shukla", url: "https://avinash-shukla1.github.io/Avinash-portfolio/biography/" },
      }).replace(/</g, "\\u003c") }} />
      <p className="text-sm font-semibold tracking-wide text-primary">ENGINEERING JOURNAL · INVENTORY MANAGEMENT</p>
      <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
      <p className="mt-4 text-muted-foreground">By <Link className="text-primary underline" href="/biography/">Avinash Shukla</Link> · December 27, 2026 · 4 min read</p>
      <div className="mt-9 space-y-5 text-base leading-8">
        <p>A shopkeeper receives two batches of the same product. The first arrived earlier, but the second expires sooner. Which should be sold first? That simple question inspired Expiry Desk, a software prototype I built while studying MCA at LNCT University in Bhopal.</p>
        <h2 className="pt-4 text-2xl font-bold">FIFO isn't always the right answer</h2>
        <p>First-in, first-out (FIFO) prioritizes the order in which goods arrived. First-expiry, first-out (FEFO) prioritizes how soon they expire. For perishable products, expiry dates can matter more than delivery dates. Expiry Desk compares these approaches using sample stock data so the difference is easy to understand.</p>
        <h2 className="pt-4 text-2xl font-bold">Make the risk visible</h2>
        <p>The tool records batches with quantity, acquisition cost and expiry date. An expiry watch lists batches due within the next seven days and estimates the amount paid to acquire that stock. This is a measure of cost at risk, not a claim of real savings or profit.</p>
        <h2 className="pt-4 text-2xl font-bold">Build for the shop, not just the cloud</h2>
        <p>I designed an offline-first, bilingual workflow for Hindi and English users. The prototype stores records locally in the browser and can run without an account or a hosted database. A sale preview shows how the requested quantity will be picked before committing the sale. Insufficient stock rejects the entire transaction instead of silently recording a partial sale.</p>
        <h2 className="pt-4 text-2xl font-bold">What's next</h2>
        <p>The next meaningful step is retailer feedback. The demo currently uses synthetic data; it has not established real-world waste reduction. I want to learn whether shopkeepers find the batch entry, expiry watch and sales workflow useful before making broader claims.</p>
      </div>
      <div className="mt-10 rounded-2xl border bg-card p-6">
        <h2 className="text-xl font-semibold">Try the prototype</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground" href="https://avinash-shukla1.github.io/expiry-desk/">Open the demo</a>
          <a className="rounded-lg border px-4 py-2 hover:bg-muted" href="https://github.com/avinash-shukla1/expiry-desk">Source and tests</a>
        </div>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Self-published technical article. Drafted with AI assistance using the project's public documentation. No claims of verified retailer adoption or real-world savings.</p>
    </article>
  )
}