import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2, ChevronRight, FileText, ShieldCheck } from "lucide-react";
import { getIndustry, INDUSTRIES_BY_CLUSTER } from "@/data/industries";
import { usePageMeta, useJsonLd, SITE_URL } from "@/lib/seo";
import NotFound from "./not-found";

const INDUSTRY_DISCIPLINE_ROOTS: Record<string, string> = {
  "healthcare-engineering": "healthcare",
  "agriculture-cannabis-facility-engineering": "agriculture",
  "cold-storage-food-processing-engineering": "cold-storage",
  "industrial-warehouse-engineering": "industrial-warehouse",
  "multifamily-residential-engineering": "multifamily",
  "data-center-engineering": "data-centers",
  "manufacturing-facility-engineering": "manufacturing",
  "military-defense-engineering": "military-defense",
  "life-science-laboratory-engineering": "life-science",
  "restaurants-food-service-engineering": "restaurants",
  "student-housing-engineering": "student-housing",
};

const DISCIPLINE_SLUGS: Record<string, string> = {
  "structural engineering": "structural-engineering",
  "mep engineering": "mep-engineering",
  "mechanical engineering": "mechanical-engineering",
  "electrical engineering": "electrical-engineering",
  "civil engineering": "civil-engineering",
  "geotechnical engineering": "geotechnical-engineering",
};

// Discipline subpages verified NOT to exist for a root (live-probed 404,
// 2026-10-19 census fix Wave B). For these, the discipline heading renders
// as plain text instead of a dead link; the discipline content still shows.
const DISCIPLINE_LINK_EXCLUSIONS = new Set([
  "agriculture/geotechnical-engineering",
  "agriculture/structural-engineering",
  "cold-storage/civil-engineering",
  "cold-storage/geotechnical-engineering",
]);

const INDUSTRY_SPECIALTY_LINKS: Record<string, { href: string; label: string }[]> = {
  "agriculture-cannabis-facility-engineering": [{ href: "/industries/cannabis/mep-engineering/", label: "Cannabis facility MEP engineering" }],
  "aviation-hangar-engineering": [{ href: "/answers/airport-fuel-storage-facility-design/", label: "Airport fuel storage facility design" }, { href: "/answers/airport-jet-blast-fence-design/", label: "Jet blast fence design — noise & deflection" }],
  "data-center-engineering": [
    { href: "/industries/distribution-centers/engineering/", label: "Distribution center engineering" },
    { href: "/industries/mission-critical/electrical-engineering/", label: "Mission-critical electrical engineering" },
    { href: "/industries/mission-critical/mechanical-engineering/", label: "Mission-critical mechanical engineering" },
  ],
  "healthcare-engineering": [
    { href: "/industries/healthcare/clinics/mep-engineering/", label: "Clinic MEP engineering" },
    { href: "/industries/healthcare/hospitals/mep-engineering/", label: "Hospital MEP engineering" },
    { href: "/industries/healthcare/medical-office-buildings/mep-engineering/", label: "Medical office MEP engineering" },
  ],
  "industrial-warehouse-engineering": [
    { href: "/industries/industrial-warehouse/warehouse-mep-engineering/", label: "Warehouse MEP engineering" },
    { href: "/industries/industrial-warehouse/warehouse-structural-engineering/", label: "Warehouse structural engineering" },
    { href: "/industries/manufacturing/mep-engineering/", label: "Manufacturing MEP engineering" },
    { href: "/industries/manufacturing/structural-engineering/", label: "Manufacturing structural engineering" },
  ],
  "cold-storage-food-processing-engineering": [
    { href: "/industries/cold-storage/mep-engineering/", label: "Cold storage MEP engineering" },
    { href: "/industries/cold-storage/structural-engineering/", label: "Cold storage structural engineering" },
  ],
  "life-science-cleanroom-engineering": [{ href: "/industries/life-science/cleanroom-mep-engineering/", label: "MEP Engineering for Cleanrooms" }],
  "military-defense-engineering": [{ href: "/industries/military-defense/mechanical-engineering/", label: "Military mechanical engineering" }],
  "multifamily-residential-engineering": [
    { href: "/industries/multifamily/apartments/mep-engineering/", label: "Apartment MEP engineering" },
    { href: "/industries/multifamily/apartments/structural-engineering/", label: "Apartment structural engineering" },
    { href: "/industries/student-housing/mep-engineering/", label: "Student housing MEP engineering" },
    { href: "/industries/multifamily/student-housing/structural-engineering/", label: "student housing structural engineer" },
  ],
  "restaurant-food-service-engineering": [{ href: "/industries/restaurants/commercial-kitchen-mep/", label: "Commercial kitchen MEP engineering" }],
  "self-storage-facility-engineering": [{ href: "/answers/self-storage-facility-engineering/", label: "Self-storage facility engineering answers" }],
};

export default function IndustryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const industry = getIndustry(slug ?? "");
  const disciplineRoot = industry ? INDUSTRY_DISCIPLINE_ROOTS[industry.slug] : undefined;
  const specialtyLinks = industry ? INDUSTRY_SPECIALTY_LINKS[industry.slug] ?? [] : [];
  const industryArticle = industry && /^[aeiou]/i.test(industry.name) ? "an" : "a";
  const quickAnswers = industry
    ? [
        {
          question: `What engineering disciplines are coordinated for ${industry.name} projects?`,
          answer: `${industry.disciplines.map((discipline) => discipline.name).join(", ")} are coordinated around the facility program, applicable codes, and permit deliverables.`,
        },
        {
          question: `What information helps define ${industryArticle} ${industry.name} engineering scope?`,
          answer: `The facility type, project type, existing conditions, jurisdiction, schedule, and required deliverables establish the basis for a project-specific engineering scope.`,
        },
        {
          question: `Which codes and standards may apply to ${industry.name} projects?`,
          answer: `Applicable requirements can include ${industry.compliance.map((item) => item.code).join(", ")}. The adopted editions and amendments must be confirmed with the authority having jurisdiction for each project.`,
        },
      ]
    : [];

  usePageMeta({
    title: industry ? industry.title : "Industry Not Found | Apex Grid Engineering",
    description: industry ? industry.meta : "Industry page not found.",
    path: `/industries/${slug}/`,
  });

  useJsonLd(
    industry
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: industry.h1,
              description: industry.meta,
              serviceType: `${industry.name} Engineering`,
              areaServed: { "@type": "Country", name: "United States" },
              provider: {
                "@type": "Organization",
                name: "Apex Grid Engineering",
                url: SITE_URL || undefined,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Industries", item: SITE_URL ? `${SITE_URL}/industries` : "/industries" },
                { "@type": "ListItem", position: 2, name: industry.name, item: SITE_URL ? `${SITE_URL}/industries/${industry.slug}/` : `/industries/${industry.slug}/` },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: quickAnswers.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ],
        }
      : null,
  );

  if (!industry) return <NotFound />;

  const clusterGroup = INDUSTRIES_BY_CLUSTER.find((g) => g.cluster.id === industry.cluster);
  const related = clusterGroup?.industries.filter((i) => i.slug !== industry.slug) ?? [];

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: quickAnswers.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-8" aria-label="Breadcrumb">
            <Link href="/industries" className="hover:text-primary transition-colors">Industries</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground/70">{industry.name}</span>
          </nav>
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">{industry.h1}</h1>
            <p className="text-xl md:text-2xl text-primary font-display font-semibold mb-8">{industry.h2}</p>
            {industry.intro.map((p, i) => (
              <p key={i} className="text-lg text-foreground/80 leading-relaxed mb-5">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">Quick Answers</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
            {industry.name} engineering questions
          </h2>
          <div className="faq space-y-3">
            {quickAnswers.map((item) => (
              <details key={item.question} className="border border-border bg-card">
                <summary className="cursor-pointer px-5 py-4 font-display font-semibold">
                  {item.question}
                </summary>
                <div className="a px-5 pb-5 text-foreground/80 leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties (blueprint H3s) */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border">
            {industry.specialties.map((s) => (
              <div key={s.heading} className="bg-card p-10">
                <div className="w-12 h-[2px] bg-primary mb-6" />
                <h3 className="text-xl font-display font-bold mb-4">{s.heading}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discipline scope */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Integrated Discipline Scope for {industry.name} Projects
          </h2>
          <p className="text-muted-foreground max-w-3xl mb-14">
            One coordinated engineering team across structural, MEP, civil, and geotechnical — one point of accountability from concept through permit.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {industry.disciplines.map((d) => (
              <div key={d.name} className="border border-border p-8 bg-card/50">
                <h3 className="text-2xl font-display font-bold mb-4">
                  {disciplineRoot && DISCIPLINE_SLUGS[d.name.toLowerCase()] && !DISCIPLINE_LINK_EXCLUSIONS.has(`${disciplineRoot}/${DISCIPLINE_SLUGS[d.name.toLowerCase()]}`) ? (
                    <Link href={`/industries/${disciplineRoot}/${DISCIPLINE_SLUGS[d.name.toLowerCase()]}/`} className="hover:text-primary transition-colors">{d.name}</Link>
                  ) : d.href ? (
                    <Link href={d.href} className="hover:text-primary transition-colors">{d.name}</Link>
                  ) : (
                    d.name
                  )}
                </h3>
                {d.body.map((p, i) => (
                  <p key={i} className="text-muted-foreground text-sm leading-relaxed mb-4">{p}</p>
                ))}
                <ul className="space-y-2 mt-5">
                  {d.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                {industry.slug === "religious-worship-facility-engineering" && d.name === "Structural Engineering" && (
                  <p className="mt-6 max-w-3xl text-foreground/80 leading-relaxed">
                    For a deeper look at the structure behind the sanctuary — long-span roof framing, balcony and steeple design, and assembly live loads — see our page dedicated to{" "}
                    <Link href="/industries/religious-worship/structural-engineering/" className="font-semibold text-primary hover:underline">
                      structural engineer for churches
                    </Link>
                    .
                  </p>
                )}
                {industry.slug === "religious-worship-facility-engineering" && d.name === "MEP Engineering" && (
                  <p className="mt-6 max-w-3xl text-foreground/80 leading-relaxed">
                    Chapels and prayer halls carry the same systems questions at a smaller scale — quiet HVAC, assembly ventilation, and lighting that serves both worship and recording. Our{" "}
                    <Link href="/answers/chapel-design/" className="font-semibold text-primary hover:underline">
                      chapel engineer
                    </Link>{" "}
                    page sets out how those scopes are designed and sealed.
                  </p>
                )}
                {industry.slug === "industrial-warehouse-engineering" && d.name === "Structural Engineering" && (
                  <p className="mt-6 max-w-3xl text-foreground/80 leading-relaxed">
                    That primary-structure scope — tilt-up concrete panels, structural steel frames, long-span roof systems, mezzanines, and the slab-on-grade floor — is set out in full on our{" "}
                    <Link href="/industries/industrial-warehouse/structural-engineering/" className="font-semibold text-primary hover:underline">
                      structural engineering of industrial facilities
                    </Link>{" "}
                    page.
                  </p>
                )}
                {industry.slug === "multifamily-residential-engineering" && d.name === "MEP Engineering" && (
                  <p className="mt-6 max-w-3xl text-foreground/80 leading-relaxed">
                    That unit-module scope — MEP systems tuned to the repetitive unit module and the shared building infrastructure, from electrical service and metering to unit HVAC selection and domestic water sizing — is set out in full on our{" "}
                    <Link href="/industries/multifamily/mep-engineering/" className="font-semibold text-primary hover:underline">
                      multifamily mep engineer
                    </Link>{" "}
                    page.
                  </p>
                )}
                {d.href && (
                  <Link href={d.href} className="inline-flex items-center gap-2 text-sm font-semibold text-primary mt-6 hover:gap-3 transition-all">
                    Explore {d.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {specialtyLinks.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-3xl font-display font-bold mb-8">Specialty <span className="text-primary">Project Types</span></h2>
            <div className="flex flex-wrap gap-3">
              {specialtyLinks.map((link) => (
                <Link key={link.href} href={link.href} className="border border-border bg-card px-5 py-3 text-sm font-medium hover:border-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
            {industry.slug === "cold-storage-food-processing-engineering" && (
              <p className="mt-8 max-w-3xl text-foreground/80 leading-relaxed">
                Inside a refrigerated facility, the box holds temperature only as well as its systems do. Engaging an{" "}
                <Link href="/industries/cold-storage/mep-engineering/" className="font-semibold text-primary hover:underline">
                  MEP engineer for cold storage
                </Link>{" "}
                covers the plant behind the refrigeration — compressor and defrost electrical loads, freezer floor heating, dock heating, low-temperature lighting, and temperature monitoring — engineered as one package with the envelope and slab work above.
              </p>
            )}
            {industry.slug === "life-science-cleanroom-engineering" && (
              <p className="mt-8 max-w-3xl text-foreground/80 leading-relaxed">
                Within life-science work, classified spaces carry their own design rules. Our{" "}
                <Link href="/industries/life-science/cleanroom-mep-engineering/" className="font-semibold text-primary hover:underline">
                  cleanroom MEP design for ISO-classified spaces
                </Link>{" "}
                covers ISO 5 through ISO 8 rooms — air changes, terminal HEPA or ULPA filtration, pressure cascades, and environmental monitoring engineered as one system and documented for certification and validation.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Facility types / project types / deliverables */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-3 gap-14">
          <div>
            <h2 className="text-2xl font-display font-bold mb-6">Facility Types We Engineer</h2>
            <ul className="space-y-3">
              {industry.facilityTypes.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 bg-primary mt-1.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold mb-6">Project Types</h2>
            <ul className="space-y-3">
              {industry.projectTypes.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 bg-primary mt-1.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
              <FileText className="w-5 h-5 text-primary" /> Deliverables
            </h2>
            <ul className="space-y-3">
              {industry.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 bg-primary mt-1.5 shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-display font-bold mb-4 flex items-center gap-4">
            <ShieldCheck className="w-7 h-7 text-primary" /> Codes &amp; Standards We Design To
          </h2>
          <p className="text-muted-foreground max-w-3xl mb-12">
            {industry.name} projects live and die by code compliance. These are the standards our drawings and calculations are built around.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
            {industry.compliance.map((c) => (
              <div key={c.code} className="bg-background p-6">
                <div className="font-mono text-sm font-bold text-primary mb-2">{c.code}</div>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Answer-engine summary */}
      <section className="py-20 bg-card border-t border-border" aria-labelledby="industry-quick-answers">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">Quick Answers</p>
            <h2 id="industry-quick-answers" className="text-3xl md:text-4xl font-display font-bold mb-10">
              {industry.name} Engineering Questions
            </h2>
            <dl className="divide-y divide-border border-y border-border">
              {quickAnswers.map((item) => (
                <div key={item.question} className="py-7">
                  <dt className="text-lg font-display font-bold mb-3">{item.question}</dt>
                  <dd className="text-muted-foreground leading-relaxed">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Related industries */}
      {related.length > 0 && (
        <section className="py-20 bg-card border-t border-border">
          <div className="container mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-display font-bold mb-8">
              Related Sectors — {clusterGroup?.cluster.name}
            </h2>
            <div className="flex flex-wrap gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/industries/${r.slug}`}
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground/80 hover:border-primary hover:text-primary transition-colors rounded-[2px]"
                >
                  {r.name} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-28 bg-secondary border-t border-border text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Start Your {industry.name} Project</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">{industry.cta}</p>
          <Link
            href="/contact"
            className="inline-flex h-14 px-8 bg-primary text-white font-bold text-sm uppercase tracking-wider items-center justify-center gap-3 rounded-[2px] hover:bg-primary/90 transition-colors"
          >
            Upload Drawings for a Scope &amp; Fee Review <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
