import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ALL_INDUSTRIES } from "@/data/industries";
import mepBg from "@assets/generated_images/mep-bg.webp";
import structuralBg from "@assets/generated_images/structural-bg.webp";
import civilBg from "@assets/generated_images/civil-bg.webp";
import assessmentBg from "@assets/generated_images/assessment-bg.webp";
import architectureBg from "@assets/generated_images/architecture-bg.webp";
import NotFound from "./not-found";
import { usePageMeta, useJsonLd, SITE_URL } from "@/lib/seo";

/**
 * Per-service page — problem-first. The problem, the fix, what you get,
 * one tap to a price. No methodology lessons.
 */
const servicesData = {
  "mep": {
    title: "MEP Design & Engineering",
    bg: mepBg,
    problem: "Uncoordinated MEP drawings are the #1 source of RFIs, change orders, and schedule delays.",
    fix: "We engineer clash-free, coordinated mechanical, electrical, and plumbing systems from day one — modeled around the structure, ready for review. Title 24 handled too.",
    youGet: [
      "Coordinated HVAC, electrical, and plumbing design",
      "Load calculations and equipment selection",
      "Title 24 energy compliance documentation",
      "Drawings built to clear plan check",
    ],
  },
  "structural": {
    title: "Structural Design & Engineering",
    bg: structuralBg,
    problem: "A structural design is useless if it spends months stuck in plan check.",
    fix: "We prepare clean, complete structural packages with the reviewer in mind — coordinated with MEP and civil, sealed by a licensed PE where required.",
    youGet: [
      "New builds, additions, ADUs, and retrofits",
      "Foundation and retaining wall design",
      "Seismic and wind analysis",
      "PE-stamped drawings where required",
    ],
  },
  "civil": {
    title: "Civil Engineering",
    bg: civilBg,
    problem: "Poor grading or undersized utilities can stall a project before the foundation is poured.",
    fix: "We handle the site work — grading, drainage, stormwater, utilities — so the land is ready for vertical construction.",
    youGet: [
      "Site grading and drainage plans",
      "Stormwater management",
      "Utility sizing and routing",
      "Permit-ready site documents",
    ],
  },
  "assessments": {
    title: "Desktop Building Assessment — based on the drawings, surveys, and photos you provide",
    bg: assessmentBg,
    problem: "Buying, renovating, or troubleshooting a building? You need facts, not assumptions.",
    fix: "Independent engineering judgment — plain-English reporting on condition, capacity, and what it will cost to fix.",
    youGet: [
      "Condition reports with capital planning",
      "MEP equipment life-expectancy analysis",
      "Structural and seismic risk review",
      "Clear, actionable recommendations",
    ],
  },
  "architecture": {
    title: "Architectural Design",
    bg: architectureBg,
    problem: "Bouncing between an architect and separate engineers means delays and redesign at every handoff.",
    fix: "Our architectural team designs alongside our engineers from the first sketch — beautiful, buildable, and coordinated before it ever reaches plan check.",
    youGet: [
      "Concept and schematic design",
      "Permit-ready construction documents",
      "Code and accessibility compliance",
      "Designed with engineering, not handed off to it",
    ],
  }
};

const servicePageMeta: Record<string, { title: string; description: string }> = {
  mep: {
    title: "MEP Design & Engineering | Apex Grid Engineering",
    description: "Coordinated mechanical, electrical, and plumbing engineering — plus Title 24. Clear prices, fast turnaround, drawings that pass plan check.",
  },
  structural: {
    title: "Structural Design & Engineering | Apex Grid Engineering",
    description: "Practical structural design for buildings, ADUs, additions, and retrofits — PE-stamped where required. Get your price in under a minute.",
  },
  civil: {
    title: "Civil Engineering | Apex Grid Engineering",
    description: "Grading, drainage, stormwater, and utility coordination — permit-ready site documents. Best price, fastest turnaround.",
  },
  assessments: {
    title: "Building Assessments | Apex Grid Engineering",
    description: "Independent engineering assessments — condition reports, MEP life-expectancy, seismic risk. Facts, not assumptions.",
  },
  architecture: {
    title: "Architectural Design | Apex Grid Engineering",
    description: "Architectural design coordinated with engineering from day one — concept through permit-ready documents.",
  },
};

export default function ServiceDetail() {
  const params = useParams();
  const serviceId = params.id as keyof typeof servicesData;
  const service = servicesData[serviceId];
  const meta = servicePageMeta[serviceId];

  usePageMeta(
    meta
      ? { ...meta, path: `/services/${serviceId}` }
      : { title: "Engineering Services | Apex Grid Engineering", description: "Integrated architecture, MEP, structural, and civil engineering.", path: "/services" }
  );

  useJsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service?.title ?? "Engineering Services",
    "description": service?.fix ?? "",
    "provider": {
      "@type": "Organization",
      "@id": "https://apexgrideng.com/#service",
      "name": "Apex Grid Engineering",
      "url": "https://apexgrideng.com/",
    },
    "url": `${SITE_URL || "https://apexgrideng.com"}/services/${serviceId}`,
    "areaServed": "United States",
    "serviceType": service?.title ?? "Engineering",
  });

  if (!service) return <NotFound />;

  return (
    <div className="flex flex-col">
      {/* Problem → fix hero */}
      <section className="relative pt-40 pb-28 overflow-hidden bg-background border-b border-border">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          {service.bg && (
            <img
              src={service.bg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover opacity-50"
            />
          )}
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <div className="max-w-3xl">
            <Link href="/services" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors mb-8">
              All services <ArrowRight className="w-3 h-3" />
            </Link>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8 text-white">
              {service.title}
            </h1>
            <p className="text-xl md:text-2xl text-primary font-bold leading-relaxed border-l-4 border-primary pl-6 mb-6">
              {service.problem}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl">
              {service.fix}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl mt-4">
              <strong className="text-white">Turnaround:</strong> most standard scopes move from kickoff to sealed drawings in weeks, not months — and your quote lands within 12–24 hours.
            </p>
            <p className="mt-6 border border-primary/40 bg-primary/10 px-5 py-4 text-base md:text-lg font-bold text-white leading-relaxed">
              Design + PE stamping only — no site visits. Send your drawings; we start from there.
            </p>
            {serviceId === "assessments" && (
              <p className="mt-4 text-lg text-foreground/80 leading-relaxed max-w-2xl">
                This is a design review based on client-provided records. It is not a site inspection, condition survey, or forensic investigation.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* What you get + price CTA */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 max-w-6xl mx-auto">

            <div>
              <h2 className="text-3xl font-display font-bold mb-10 text-white flex items-center gap-4">
                <span className="w-12 h-1 bg-primary inline-block"></span>
                What you get
              </h2>
              <ul className="space-y-5">
                {service.youGet.map((item) => (
                  <li key={item} className="flex items-start gap-4 text-lg text-foreground/90">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="sticky top-32 bg-background border border-border p-8 rounded-sm">
                <div className="w-12 h-1 bg-primary mb-6"></div>
                <h3 className="font-display font-bold text-2xl mb-4 text-white">Start your project</h3>
                <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                  Tell us what you need and where the project is. An engineer reviews
                  every request — written scope and fee back within 12–24 hours.
                </p>
                <Link
                  href="/contact"
                  className="flex h-14 bg-primary text-white font-bold text-sm uppercase tracking-wider items-center justify-center w-full hover:bg-primary/90 transition-colors rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/contact"
                  className="mt-4 flex h-14 border border-border text-foreground font-bold text-sm uppercase tracking-wider items-center justify-center w-full hover:border-primary/50 transition-colors rounded-sm"
                >
                  Send Us Your Plans
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {serviceId === "mep" && (
        <section className="py-16 bg-background border-t border-border">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <h2 className="text-2xl font-display font-bold mb-4 text-white">How a Coordinated MEP Package Comes Together</h2>
            <p className="text-muted-foreground max-w-3xl leading-relaxed mb-10">
              Mechanical, electrical, and plumbing systems share the same ceilings, shafts, and walls. We design them
              as one package — each discipline sized from the same basis, routed against the same structure, and
              checked against the others before the set goes out.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div>
                <h3 className="font-display font-bold text-xl mb-3 text-white">Mechanical</h3>
                <p className="text-muted-foreground leading-relaxed">
                  HVAC design starts with heating and cooling load calculations for the building's actual envelope,
                  occupancy, and use. Equipment selection, duct layout, and ventilation rates are then built from
                  those numbers — not rules of thumb.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl mb-3 text-white">Electrical</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Electrical design covers service sizing and load calculations, distribution and panel schedules,
                  and lighting layouts, ensuring alignment with mechanical equipment to maintain consistency in
                  nameplate loads and circuiting across the set.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl mb-3 text-white">Plumbing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Plumbing design includes water and sanitary sizing from fixture-unit calculations, venting, and gas
                  piping where the project needs it — routed to clear the structure and the other trades, not drawn
                  over them.
                </p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-3xl leading-relaxed mt-10">
              Before delivery, the three disciplines are checked against the structure and against each other; that
              coordination pass is what keeps RFIs and field conflicts down. California projects can include Title 24
              energy compliance documentation, and plan-review corrections are handled by the same team that produced
              the set. Where a project requires it, drawings can be sealed by a licensed PE.
            </p>
            <p className="text-muted-foreground max-w-3xl leading-relaxed mt-6">
              When the set goes in under a seal, our guide to the{" "}
              <Link href="/resources/permit/what-is-a-pe-stamp/" className="font-semibold text-primary hover:underline">
                MEP PE stamp
              </Link>{" "}
              sets out what the stamp certifies, what responsible charge requires of the engineer who applies it, and what a stamp never covers.
            </p>
            <p className="text-muted-foreground max-w-3xl leading-relaxed mt-6">Tenant improvements are the most common MEP project type we handle. Our <Link href="/resources/mep/mep-tenant-improvement/" className="font-semibold text-primary hover:underline">tenant improvement mep engineer</Link> guide walks through the mechanical, electrical, and plumbing scope a build-out requires, and what the permit set includes.</p>
          </div>
        </section>
      )}

      {serviceId === "mep" && (
        <section className="py-16 bg-card border-t border-border">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <h2 className="text-2xl font-display font-bold mb-4 text-white">MEP Engineering for Cleanrooms</h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              One MEP specialty carries its own design rules:{" "}
              <Link href="/industries/life-science/cleanroom-mep-engineering/" className="font-semibold text-primary hover:underline">
                MEP engineering for cleanrooms
              </Link>{" "}
              — ISO 5 through ISO 8 classified spaces where air changes, HEPA or ULPA filtration, pressure cascades, and environmental monitoring are engineered as a single system and documented for certification and validation.
            </p>
          </div>
        </section>
      )}

      {serviceId === "mep" && (
        <section className="py-16 bg-background border-t border-border">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <h2 className="text-2xl font-display font-bold mb-4 text-white">MEP Coverage, Market by Market</h2>
            <p className="text-muted-foreground max-w-3xl leading-relaxed">
              Where the work sits matters. Our MEP teams support{" "}
              <Link href="/locations/texas/fort-worth/mep-engineering/" className="font-semibold text-primary hover:underline">
                MEP engineering in Fort Worth
              </Link>{" "}
              and the wider Texas market,{" "}
              <Link href="/locations/missouri/kansas-city/mep-engineering/" className="font-semibold text-primary hover:underline">
                MEP design in Kansas City
              </Link>{" "}
              for Missouri projects, and{" "}
              <Link href="/locations/oklahoma/oklahoma-city/" className="font-semibold text-primary hover:underline">
                MEP engineering in Oklahoma City
              </Link>
              . In Arizona, coverage runs from{" "}
              <Link href="/locations/arizona/mesa/" className="font-semibold text-primary hover:underline">
                MEP services in Mesa
              </Link>{" "}
              and the East Valley to{" "}
              <Link href="/locations/arizona/avondale/" className="font-semibold text-primary hover:underline">
                MEP engineering in Avondale
              </Link>{" "}
              in the West Valley. Deep-dive coverage continues with{" "}
              <Link href="/locations/arizona/scottsdale/mep-engineering/" className="font-semibold text-primary hover:underline">
                Scottsdale MEP engineering
              </Link>{" "}
              and its certificate regime,{" "}
              <Link href="/locations/arizona/tempe/" className="font-semibold text-primary hover:underline">
                Tempe
              </Link>{" "}
              and its portal route,{" "}
              <Link href="/locations/arkansas/texarkana/" className="font-semibold text-primary hover:underline">
                Texarkana
              </Link>{" "}
              and its two code systems on one street,{" "}
              <Link href="/locations/texas/pearland/" className="font-semibold text-primary hover:underline">
                Pearland
              </Link>{" "}
              and its three-county map, and{" "}
              <Link href="/locations/arizona/chandler/" className="font-semibold text-primary hover:underline">
                Chandler
              </Link>{" "}
              and its fab corridor.
            </p>
          </div>
        </section>
      )}

      {serviceId === "mep" && (
        <section className="py-16 bg-card border-t border-border">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <h2 className="text-2xl font-display font-bold mb-4 text-white">MEP Engineering for Multifamily Developments</h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              Multifamily work asks MEP to balance individual unit comfort with building-wide system efficiency. Our{" "}
              <Link href="/industries/multifamily/mep-engineering/" className="font-semibold text-primary hover:underline">
                multifamily mep engineer
              </Link>{" "}
              page sets out how unit HVAC selection, electrical service and metering, domestic water sizing, and corridor ventilation are coordinated for apartment and residential buildings.
            </p>
          </div>
        </section>
      )}

      {/* Industries we serve */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-2xl font-display font-bold mb-4 text-white">Industries we serve</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            {service.title} scoped for the codes, systems, and review agencies of your sector.
          </p>
          <div className="flex flex-wrap gap-3">
            {ALL_INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}/`}
                className="px-4 py-2 border border-border text-sm text-foreground/80 hover:text-primary hover:border-primary/50 transition-colors rounded-sm"
              >
                {industry.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
