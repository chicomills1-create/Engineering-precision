import { useCallback, useRef, useState, type DragEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateLead } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePageMeta, useJsonLd } from "@/lib/seo";
import { getFirstTouchValue, getSourceAttribution } from "@/lib/firstTouch";
import { APEX_GRID_BUSINESS_SCHEMA } from "@/lib/business-schema";
import { Check, Stamp, PencilRuler, Calculator, UploadCloud, FileUp, X, Loader2 } from "lucide-react";

const leadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").min(3, "Email is required"),
  company: z.string().optional(),
  phone: z.string().optional(),
  need: z.string().min(1, "Tell us what you need"),
  projectLocation: z.string().optional(),
  whenNeeded: z.string().optional(),
  message: z.string().min(1, "Project details are required"),
});

type LeadFormValues = z.infer<typeof leadSchema>;

const PAGE_META = {
  title: "Contact Us | Apex Grid Engineering",
  description: "Get in touch with Apex Grid Engineering. Send us a message and we'll get back to you within 12–24 hours.",
  path: "/contact",
};

/** Big tap cards instead of dropdowns — "what do you need?" */
const NEEDS = [
  { value: "pe-stamp", icon: Stamp, label: "Stamp my plans" },
  { value: "design", icon: PencilRuler, label: "Design my project" },
  { value: "calculations", icon: Calculator, label: "Run the numbers" },
];

const MAX_FILE_BYTES = 20 * 1024 * 1024;

const ALLOWED_FILE_EXTENSIONS = new Set([
  "pdf", "dwg", "dxf", "rvt", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
  "zip", "jpg", "jpeg", "png", "tif", "tiff",
]);

type UploadedFile = {
  objectPath: string;
  name: string;
  size: number;
};

export default function Contact() {
  usePageMeta(PAGE_META);
  useJsonLd(APEX_GRID_BUSINESS_SCHEMA);

  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);
  const websiteRef = useRef<HTMLInputElement>(null);
  const formLoadedAt = useRef<number>(Date.now());

  const createLead = useCreateLead();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Drawing uploads — the exact mechanism the homepage PlanDropZone uses:
  // each file goes straight to /api/client/uploads as a raw-body POST with
  // the x-file-name header, and the returned object paths ride the lead's
  // attachments field (the FAQ below promises exactly this).
  const uploadFiles = useCallback(async (files: FileList | File[] | null) => {
    if (!files?.length) return;
    setUploading(true);
    setUploadError("");
    try {
      const uploaded: UploadedFile[] = [];
      for (const file of Array.from(files)) {
        const extension = file.name.split(".").pop()?.toLowerCase() || "";
        if (!ALLOWED_FILE_EXTENSIONS.has(extension)) {
          throw new Error(
            `${file.name} is not supported. Use PDF, DWG, DXF, Revit, image, Office, or ZIP files.`
          );
        }
        if (file.size > MAX_FILE_BYTES) {
          throw new Error(`${file.name} exceeds the 20 MB per-file limit.`);
        }
        const response = await fetch("/api/client/uploads", {
          method: "POST",
          headers: {
            "Content-Type": "application/octet-stream",
            "x-file-name": encodeURIComponent(file.name),
          },
          body: file,
        });
        const result = (await response.json()) as {
          objectPath?: string;
          name?: string;
          uploadToken?: string;
          error?: string;
        };
        if (!response.ok || !result.objectPath || !result.uploadToken) {
          throw new Error(result.error || `Could not upload ${file.name}`);
        }
        uploaded.push({
          objectPath: result.objectPath,
          name: result.name || file.name,
          size: file.size,
        });
      }
      setUploadedFiles((current) => [...current, ...uploaded].slice(0, 20));
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "File upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, []);

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    void uploadFiles(event.dataTransfer.files);
  };

  const removeFile = (objectPath: string) => {
    setUploadedFiles((current) => current.filter((f) => f.objectPath !== objectPath));
  };

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      need: "",
      projectLocation: "",
      whenNeeded: "",
      message: "",
    },
  });

  const selectedNeed = form.watch("need");

  const onSubmit = async (data: LeadFormValues) => {
    try {
      const params = new URLSearchParams(window.location.search);
      const partnerCode = params.get("partner") || undefined;
      // Fleet attribution (2026-10-27): review-fleet properties link here
      // as /contact?ref=<property-slug>. Capture it into the lead's source
      // ("fleet:<slug>") so fleet inquiries are distinguishable from direct
      // traffic in the leads table and the SEO status rollup, which groups
      // by source. utm_source, when present, still wins; the raw query
      // string is also preserved verbatim in landingPath below.
      const refParam = params.get("ref");
      const fleetRef = refParam && /^[a-z0-9-]{1,60}$/.test(refParam) ? refParam : undefined;
      const leadPayload = {
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        services: data.need,
        projectLocation: data.projectLocation || undefined,
        whenNeeded: data.whenNeeded || undefined,
        message: data.message,
        attachments: uploadedFiles.map((f) => f.objectPath),
        source: getFirstTouchValue("utm_source") || (fleetRef ? `fleet:${fleetRef}` : (document.referrer ? "referral" : "direct")),
        medium: getFirstTouchValue("utm_medium"),
        campaign: getFirstTouchValue("utm_campaign"),
        gclid: getFirstTouchValue("gclid"),
        landingPath: `${window.location.pathname}${window.location.search}`,
        referrer: document.referrer || undefined,
        referralPartnerCode: partnerCode,
        ...getSourceAttribution(),
      };
      // Anti-spam shield fields (2026-10-22): honeypot value + form-load
      // timestamp, read by the server route; not part of the lead shape.
      Object.assign(leadPayload, {
        website: websiteRef.current?.value ?? "",
        _ts: formLoadedAt.current,
      });
      await createLead.mutateAsync({ data: leadPayload });
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({ event: "lead_submit_success" });
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your message. Please try again.",
      });
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col min-h-[80vh] items-center justify-center pt-20 pb-32 bg-background">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/20">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">Got it.</h1>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Your message is on its way. We'll get back to you within 12–24 hours.
          </p>
          <button
            onClick={() => {
              form.reset();
              setUploadedFiles([]);
              setUploadError("");
              setIsSuccess(false);
            }}
            className="h-14 px-8 border border-border text-foreground font-bold text-sm uppercase tracking-wider hover:bg-card transition-colors rounded-sm"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <section className="relative pt-32 pb-16 bg-background border-b border-border">
        {/* SEASONAL — Christmas accent, added 2026-11-10, REMOVE by 2027-01-02 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.55) 0 2px, transparent 3px), radial-gradient(circle, rgba(255,255,255,0.35) 0 1.5px, transparent 2.5px), radial-gradient(circle, rgba(218,27,43,0.55) 0 2px, transparent 3px), radial-gradient(circle, rgba(255,255,255,0.45) 0 1.5px, transparent 2.5px), radial-gradient(circle, rgba(255,255,255,0.30) 0 2px, transparent 3px)",
            backgroundSize: "260px 96px",
            backgroundPosition: "12px 18px, 84px 52px, 148px 26px, 196px 64px, 232px 38px",
            backgroundRepeat: "repeat-x",
          }}
        />
        <div className="container mx-auto px-4 md:px-8 max-w-3xl text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight mb-6 text-white">
            Get in touch
          </h1>
          <p className="text-xl text-foreground/80 leading-relaxed">
            Send us a message — we'll get back to you within 12–24 hours.
          </p>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
            <p className="mb-10 text-lg md:text-xl font-bold text-white leading-relaxed">
            We don't do site visits. We handle design work and PE stamping — our licensed PEs design and stamp your project from the drawings, surveys, photos, and records you send us, so work can start fast, in your state, without waiting for a trip to the site.
          </p>

        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
              <label>
                Website (optional)
                <input ref={websiteRef} name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

              {/* Step 1 — what do you need (tap cards) */}
              <div>
                <span className="block text-lg font-display font-bold text-white mb-5">
                  1. What do you need?
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {NEEDS.map((need) => {
                    const active = selectedNeed === need.value;
                    return (
                      <button
                        key={need.value}
                        type="button"
                        onClick={() => form.setValue("need", need.value, { shouldValidate: true })}
                        aria-pressed={active}
                        className={`flex flex-col items-center gap-3 p-6 border-2 rounded-sm transition-colors min-h-[140px] justify-center focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                          active
                            ? "border-primary bg-primary/10"
                            : "border-border bg-background hover:border-primary/50"
                        }`}
                      >
                        <need.icon className={`w-8 h-8 ${active ? "text-primary" : "text-muted-foreground"}`} strokeWidth={1.5} />
                        <span className={`font-bold ${active ? "text-white" : "text-foreground/80"}`}>{need.label}</span>
                      </button>
                    );
                  })}
                </div>
                {form.formState.errors.need && (
                  <p className="mt-3 text-sm text-destructive">{form.formState.errors.need.message}</p>
                )}
              </div>

              {/* Step 2 — your info */}
              <div>
                <div className="text-lg font-display font-bold text-white mb-5">2. Your info</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Your name *" className="h-14 bg-background border-border rounded-sm focus-visible:ring-primary text-base" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Email *" type="email" className="h-14 bg-background border-border rounded-sm focus-visible:ring-primary text-base" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Phone (optional)" type="tel" className="h-14 bg-background border-border rounded-sm focus-visible:ring-primary text-base" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Company (optional)" className="h-14 bg-background border-border rounded-sm focus-visible:ring-primary text-base" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="projectLocation"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Project location (city, state)" className="h-14 bg-background border-border rounded-sm focus-visible:ring-primary text-base" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Step 3 — your message */}
              <div>
                <div className="text-lg font-display font-bold text-white mb-5">3. Your message</div>
                <FormField
                  control={form.control}
                  name="whenNeeded"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="When do you need it? (optional)" className="h-14 bg-background border-border rounded-sm focus-visible:ring-primary text-base mb-4" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="What can we help you with? *"
                          className="min-h-[140px] bg-background border-border rounded-sm focus-visible:ring-primary resize-none text-base p-4"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Step 4 — attach your drawings (optional) */}
              <div>
                <div className="text-lg font-display font-bold text-white mb-5">
                  4. Attach your drawings <span className="text-sm font-normal text-muted-foreground">(optional)</span>
                </div>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-sm p-8 text-center cursor-pointer transition-colors ${
                    dragging
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/60 bg-background"
                  }`}
                  role="button"
                  aria-label="Drop your drawings here or click to browse"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click(); }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.dwg,.dxf,.rvt,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.jpg,.jpeg,.png,.tif,.tiff"
                    className="hidden"
                    onChange={(e) => void uploadFiles(e.target.files)}
                  />
                  <UploadCloud className="w-10 h-10 text-primary mx-auto mb-3" strokeWidth={1.5} />
                  <p className="text-lg font-display font-bold text-white mb-1">
                    Drop your drawings here
                  </p>
                  <p className="text-sm text-muted-foreground">
                    PDF, DWG, DXF, Revit, images, Office, or ZIP — up to 20 MB each.
                  </p>
                      <p className="mt-3 text-sm text-foreground/80">
                    Upload your drawings, survey, photos, and records. No site visit will be scheduled.
                  </p>
              {uploading && (
                    <p className="mt-3 text-sm text-muted-foreground flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" /> Uploading…
                    </p>
                  )}
                </div>
                {uploadError && (
                  <p className="mt-3 text-sm text-destructive" role="alert">{uploadError}</p>
                )}
                {uploadedFiles.length > 0 && (
                  <ul className="mt-4 border border-border rounded-sm divide-y divide-border bg-background">
                    {uploadedFiles.map((file) => (
                      <li key={file.objectPath} className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className="flex items-center gap-3 min-w-0">
                          <FileUp className="w-5 h-5 text-primary shrink-0" />
                          <span className="text-sm text-foreground truncate">{file.name}</span>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {(file.size / 1024 / 1024).toFixed(1)} MB
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(file.objectPath)}
                          className="p-1 text-muted-foreground hover:text-white rounded-sm"
                          aria-label={`Remove ${file.name}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                disabled={createLead.isPending || uploading}
                className="h-16 w-full bg-primary text-white font-bold text-base uppercase tracking-wider flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50 rounded-sm focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:outline-none"
              >
                {createLead.isPending ? "Sending..." : "Send Message"}
              </button>
              <p className="text-center text-sm text-muted-foreground -mt-6">
                Prefer email? <a href="mailto:info@apexgrideng.com" className="text-primary hover:underline">info@apexgrideng.com</a>
                {" · "}(480) 490-0064
              </p>
            </form>
          </Form>
        </div>
      </section>
      {/* Info section — services, details, FAQ */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Engineering support, coast to coast
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed mb-6">
            Apex Grid Engineering is a full-service MEP, structural, and civil engineering firm
            licensed in 49 states. Whether you need a PE stamp on finished plans, a complete
            ground-up design, or fast engineering calculations to keep a project moving, our team
            delivers stamped, permit-ready documents with some of the fastest turnarounds in the
            industry — initial responses within 12 to 24 hours.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed mb-12">
            We serve architects, general contractors, developers, franchise owners, and property
            owners nationwide. From single-site tenant improvements to multi-state franchise
            rollouts and prototype stamping programs, one point of contact covers every
            jurisdiction your project touches.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-4">Contact details</h3>
              <ul className="space-y-3 text-foreground/80">
                <li>
                  <span className="font-semibold text-white">Email: </span>
                  <a href="mailto:info@apexgrideng.com" className="text-primary hover:underline">info@apexgrideng.com</a>
                </li>
                <li>
                  <span className="font-semibold text-white">Phone: </span>(480) 490-0064
                </li>
                <li>
                  <span className="font-semibold text-white">Hours: </span>Monday–Friday, 8:00 AM – 5:00 PM MST
                </li>
                <li>
                  <span className="font-semibold text-white">Service area: </span>All 49 licensed states — Arizona, California, Texas, Florida, and nationwide
                </li>
                <li>
                  <span className="font-semibold text-white">Response time: </span>12–24 hours on every inquiry
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-4">What we can do for you</h3>
              <ul className="space-y-3 text-foreground/80 list-disc list-inside">
                <li>PE stamping and plan sealing in 49 states</li>
                <li>MEP, structural, and civil engineering design</li>
                <li>Engineering calculations and peer review</li>
                <li>Plan-check corrections and permit expediting</li>
                <li>Title 24 and energy code compliance</li>
                <li>Franchise and multi-site rollout engineering</li>
              </ul>
            </div>
          </div>

          <h3 className="text-2xl font-display font-bold text-white mb-8">Common questions</h3>
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-bold text-white mb-2">How fast can I get my plans stamped?</h4>
              <p className="text-foreground/80 leading-relaxed">
                Most stamping requests are reviewed within 12 to 24 hours. Straightforward
                residential and light-commercial plans are often turned around in one to two
                business days; larger or multi-discipline projects get a firm timeline up front.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Do you work in my state?</h4>
              <p className="text-foreground/80 leading-relaxed">
                We hold active engineering licensure in 49 states — every state except Alaska.
                If your project is in the continental United States, we can stamp it.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">What do you need from me to start?</h4>
              <p className="text-foreground/80 leading-relaxed">
                Just send your plans and the project location using the form above. Include
                drawings in PDF or CAD format if you have them, plus any plan-check comments
                or jurisdiction requirements. We will confirm scope and pricing before any work begins.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Can you handle multi-site or franchise rollouts?</h4>
              <p className="text-foreground/80 leading-relaxed">
                Yes — multi-site programs are one of our specialties. We adapt a single
                prototype across dozens or hundreds of jurisdictions, handling the
                state-by-state stamping, code variations, and permit coordination under one roof.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Do you do site visits or inspections?</h4>
              <p className="text-foreground/80 leading-relaxed">
                No — we don't do site visits or on-site inspections. We handle design work and PE stamping only. Send us your drawings, survey, photos, and any existing records, and our licensed PEs will design and stamp your project from those. If something is missing or unclear, we'll tell you exactly what to send — we won't hold your project up waiting for a site trip.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
