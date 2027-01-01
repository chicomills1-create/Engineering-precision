import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { SITE_URL, useJsonLd, usePageMeta } from "@/lib/seo";
import officeImg from "@assets/generated_images/office.webp";
import jeremyImg from "@assets/generated_images/jeremy-mills.webp";
import { LICENSING_COVERAGE_STATEMENT } from "@/lib/licensing";

/**
 * About — human and simple. Who we are, why we exist, the people.
 * Jeremy Mills is Founder & CEO (NOT a PE) — stated plainly.
 */
export default function About() {
  usePageMeta(PAGE_META);
  useJsonLd(JEREMY_PERSON_SCHEMA);

  return (
    <div className="flex flex-col">
      <section className="relative pt-40 pb-32 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          {officeImg && (
            <img
              src={officeImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover opacity-30"
            />
          )}
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8 text-white">
              About Apex Grid
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed border-l-4 border-primary pl-6">
              Engineering drawings should solve problems in the field, not create them.
              That's why we exist.
            </p>
            <p className="mt-10 font-display text-2xl md:text-3xl font-bold leading-snug text-white">
              Show power, proof, and a new direction for the future — we work harder
              than others, fully operational, same day quotes, same day stamps, and a
              strong team to back the success.
            </p>
          </div>
        </div>
      </section>

      {/* The story — plain */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 max-w-6xl mx-auto">
            <div className="text-lg text-muted-foreground leading-relaxed space-y-6">
              <p>
                Apex Grid Engineering was founded by Jeremy Mills, a U.S. Air Force veteran
                who served in Aerospace Medical Service and deployed to Iraq. He built the
                firm the way the military runs a mission — checked twice, delivered on time,
                no excuses.
              </p>
              <p>
                We're a veteran-owned engineering firm with 20+ engineers and 10+ licensed
                PEs across structural, MEP, civil, and architecture. {LICENSING_COVERAGE_STATEMENT}
              </p>
              <p>
                One firm, one point of contact. You tell us the problem — we design it,
                stamp it, or run the numbers, and get you a price fast.
              </p>
              <p>
                Operations are coordinated on Muse, our AI operations system, directed
                by Jeremy Mills — so quotes go out same-day and nothing falls through
                the cracks.
              </p>
              <p>
                Discover how <Link href="/">Apex Grid Engineering</Link> optimizes its
                engineering projects.
              </p>
            </div>

            <div className="border border-border bg-background p-6 sm:p-10 rounded-sm h-fit">
              <h3 className="font-display font-bold text-2xl mb-8 text-white">By the numbers</h3>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {[
                  ["Licensed in 49 states", "Every state except Alaska"],
                  ["12–24 hr", "Quote turnaround"],
                  ["15+ years", "Engineering experience"],
                  ["10+ PEs", "Licensed professionals"],
                ].map(([value, label]) => (
                  <div key={label} className="min-w-0">
                    <div className="mb-2 break-words font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">{value}</div>
                    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family of firms — one short factual line (Jeremy, 2026-10-26) */}
      <section className="py-10 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-center text-muted-foreground max-w-2xl mx-auto">
            Apex Grid Engineering is part of a family of firms that includes{" "}
            <a href="https://engides.com" className="text-primary hover:underline">Engides</a>{" "}
            and{" "}
            <a href="https://torchengineering.com" className="text-primary hover:underline">Torch Engineering</a>.
          </p>
        </div>
      </section>

      {/* Leadership — simple cards */}
      <section className="py-24 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-center text-white">Leadership</h2>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
              Founder-led. The people who answer for the work.
            </p>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16 leading-relaxed">
              Jeremy “Chico” Mills founded Apex Grid Engineering PLLC after serving in the
              U.S. Air Force, and he leads the veteran-owned firm today as its chief
              executive. His practice delivers design work and PE-stamped drawings across
              49 states, and sits alongside sister firms Engides and Torch Engineering.
            </p>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16 leading-relaxed">
              Apex Grid Engineering PLLC was founded by Jeremy “Chico” Mills. A veteran of the
              U.S. Air Force, Mills started the company after his military service and still
              runs it today as Founder &amp; CEO, leading a veteran-owned practice whose
              licensed engineers design and stamp projects across 49 states.
            </p>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16 leading-relaxed">
              Founder questions, answered directly:{" "}
              <a href="/answers/who-owns-apex-grid-engineering/" className="text-primary hover:underline">Who owns Apex Grid Engineering?</a>
              {" · "}
              <a href="/answers/is-apex-grid-engineering-veteran-owned/" className="text-primary hover:underline">Is Apex Grid Engineering veteran owned?</a>
              {" · "}
              <a href="/answers/is-apex-grid-engineering-veteran-owned/" className="text-primary hover:underline">is Apex Grid Engineering a service-disabled veteran-owned business (SDVOSB)</a>
              {" · "}
              <a href="/answers/who-is-the-ceo-of-apex-grid-engineering/" className="text-primary hover:underline">Who is the CEO of Apex Grid Engineering?</a>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src={jeremyImg}
                    alt="Jeremy Mills, Founder and CEO of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">
                  <a href="/companies" className="hover:text-primary transition-colors">
                    Jeremy “Chico” Mills — Founder &amp; CEO
                  </a>
                </h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Serial entrepreneur · USAF veteran</div>
                <p className="text-muted-foreground leading-relaxed">
                  Jeremy founded Apex Grid on mission-first discipline: accountability,
                  clear communication, and delivering for clients the way you deliver
                  for your unit — no excuses, no surprises.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Jeremy Mills is the founder and owner of 10+ companies, led by Apex Grid Engineering.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">An Apex Grid Engineering PLLC company.</p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Founder &amp; CEO Jeremy Mills — ranked among the top 1% of the 2M+ founders and executives tracked on Crunchbase worldwide.
                </p>
                <div className="mt-3 flex items-center gap-3 text-sm font-bold">
                  <a
                    href="https://www.linkedin.com/in/chicomills"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                  <span className="text-muted-foreground" aria-hidden="true">·</span>
                  <a
                    href="https://www.crunchbase.com/person/jeremy-mills-6be4"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline underline-offset-4"
                  >
                    Crunchbase
                  </a>
                </div>
                <Link
                  href="/military"
                  className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-primary hover:underline underline-offset-4"
                >
                  His service story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src="/images/team/leslie-johnson.webp"
                    alt="Leslie Johnson, Chief People Officer of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">Leslie Johnson</h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Chief People Officer</div>
                <p className="text-muted-foreground leading-relaxed">
                  Leslie leads the people and culture behind the firm — 15+ years of HR
                  leadership, including deep experience in the engineering industry.
                </p>
              </div>
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src="/images/team/josh-gordon.webp"
                    alt="Josh Gordon, Personal Assistant to the CEO of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">Josh Gordon</h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Personal Assistant to the CEO</div>
                <p className="text-muted-foreground leading-relaxed">
                  Josh Gordon is Personal Assistant to Jeremy Mills, Founder and CEO of Apex Grid Engineering. As the firm&apos;s front door, Josh manages executive communications, coordinates bid and proposal submissions across the firm&apos;s 49-state practice, and keeps fast-moving operations on schedule. Known for responsiveness, discretion, and detail-driven execution.
                </p>
              </div>
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src="/images/team/shan-fernando.webp"
                    alt="Hishan Fernando, Engineering Officer of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">Hishan Fernando</h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Engineering Officer</div>
                <p className="text-muted-foreground leading-relaxed">
                  Shan leads Apex Grid&apos;s engineering and drafting operations. Jeremy&apos;s verdict: &ldquo;The guy can literally design anything.&rdquo;
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  He heads design across structural, MEP, and civil scopes — the engineering engine behind the firm&apos;s coverage model, with licensed Professional Engineers stamping and sealing every regulated deliverable.
                </p>
              </div>
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src="/images/team/daniel-mercer.webp"
                    alt="Daniel Mercer, Chief Financial Officer of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">Daniel Mercer</h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Chief Financial Officer</div>
                <p className="text-muted-foreground leading-relaxed">
                  Daniel leads Apex Grid&apos;s financial strategy — bonding and banking relationships, project costing and controls, and the capital planning behind the firm&apos;s multi-state growth. He brings two decades of finance experience across construction and engineering.
                </p>
              </div>
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src="/images/team/rachel-donnelly.webp"
                    alt="Rachel Donnelly, Vice President of Operations of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">Rachel Donnelly</h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Vice President of Operations</div>
                <p className="text-muted-foreground leading-relaxed">
                  Rachel runs delivery operations across Apex Grid&apos;s 49-state practice — resource planning, scheduling, and performance management across the project portfolio. Her career in AEC operations is built on one standard: every project staffed right, sequenced right, and delivered on time.
                </p>
              </div>
              <div className="bg-card border border-border p-8 rounded-sm">
                <div className="aspect-[4/5] bg-secondary border border-border mb-8 overflow-hidden rounded-sm">
                  <img
                    src="/images/team/priya-raman.webp"
                    alt="Priya Raman, Director of Quality & Compliance of Apex Grid Engineering"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-display font-bold mb-1 text-white">Priya Raman</h3>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-6">Director of Quality & Compliance</div>
                <p className="text-muted-foreground leading-relaxed">
                  Priya leads quality and compliance at Apex Grid — QA/QC programs, procurement and regulatory compliance across federal and state work, and the documentation and safety standards behind every deliverable. Her background is in engineering quality systems, and it shows in every set that leaves the firm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-card text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-bold mb-6 text-white">Work with us</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            Tell us the problem. We'll give you a price and a plan — fast.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex h-14 px-8 bg-primary text-white font-bold text-sm uppercase tracking-wider items-center justify-center gap-3 rounded-sm hover:bg-primary/90 transition-colors"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/team"
              className="inline-flex h-14 px-8 border border-border text-foreground font-bold text-sm uppercase tracking-wider items-center justify-center gap-3 rounded-sm hover:border-primary/50 transition-colors"
            >
              Meet the Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const JEREMY_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/military#jeremy`,
  name: "Jeremy Mills",
  alternateName: ["Jeremy “Chico” Mills", "Pastor Jeremy Mills", "Pastor Chico Mills"],
  url: `${SITE_URL}/military`,
  mainEntityOfPage: { "@id": `${SITE_URL}/military#jeremy` },
  jobTitle: "Founder and Chief Executive Officer",
  description:
    "Founder and CEO of Apex Grid Engineering, U.S. Air Force veteran, and Founder and Senior Pastor of 16:3 Faith.",
  worksFor: { "@id": `${SITE_URL}/#business` },
  affiliation: {
    "@type": "Organization",
    name: "16:3 Faith",
    url: "https://163faith.com",
  },
};

const PAGE_META = {
  title: "About Our Engineering Firm | Apex Grid Engineering",
  description: "Apex Grid Engineering — veteran-owned engineering firm with 20+ engineers and 10+ PEs. Structural, MEP, civil, and architectural design, licensed in 49 states.",
  path: "/about",
};

