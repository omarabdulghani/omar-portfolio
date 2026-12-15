import { useEffect, useMemo, useState, type ReactNode, type RefObject } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectGallery, {
  type ProjectGalleryHandle,
  type ProjectGalleryMedia,
} from "@/components/ProjectGallery";
import DeviceMockup from "@/components/DeviceMockup";
import { trackEvent } from "@/lib/analytics";

/**
 * Shared "case study" layout for project detail pages (prototype).
 * Every piece of project content that the old layout shows is shown here too;
 * only the arrangement and styling change.
 */

type Labels = Record<string, any>;

export type CaseStudyNextProject = {
  id: string;
  title: string;
  image: string;
  category?: string;
};

type CaseStudyLayoutProps = {
  projectId: string;
  /** Raw project entry (device mockups, logo classes). */
  project: any;
  /** Localized project entry (all text). */
  p: any;
  labels: Labels;
  clientLabel: string;
  backLabel: string;
  letsTalkLabel: string;
  galleryRef: RefObject<ProjectGalleryHandle | null>;
  renderRichText: (text: string) => ReactNode;
  isPdfHref: (href?: string) => boolean;
  isVideoHref: (href?: string) => boolean;
  nextProject?: CaseStudyNextProject;
  onExitToPortfolio: () => void;
};

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground rtl:normal-case rtl:tracking-normal rtl:text-sm";

// Body copy: comfortable size and line height, bold lead-ins stand out,
// bullets get accent dots that sit on the correct side in RTL.
const prose = [
  "space-y-5 text-[1.0625rem] leading-[1.7] md:text-[1.125rem] text-foreground/80 text-pretty",
  "[&_strong]:font-semibold [&_strong]:text-foreground",
  "[&_ul]:list-none [&_ul]:pl-0 [&_ul]:space-y-3.5",
  "[&_li]:relative [&_li]:ps-6",
  "[&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:start-0 [&_li]:before:top-[0.72em]",
  "[&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-primary",
].join(" ");

const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif)(\?|$)/i;

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-7 flex items-baseline gap-4">
      <span className="font-heading text-sm font-medium tabular-nums text-primary">{number}</span>
      <h2 className="font-heading text-3xl font-semibold tracking-[-0.02em] text-balance md:text-[2.5rem] md:leading-[1.15] rtl:tracking-normal">
        {title}
      </h2>
    </div>
  );
}

function ClientMark({ p, project }: { p: any; project: any }) {
  const logoClass = (extra?: string) =>
    `${extra || p.clientLogoClass || project.clientLogoClass || "h-9"} w-auto object-contain`;

  if (p.clientLogos?.length) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        {p.clientLogos.map((logo: any, i: number) => {
          const img = <img src={logo.src} alt={logo.alt || "Client logo"} className={`${logoClass(logo.logoClass)} ${logo.lightModeClass ?? ""}`} />;
          return logo.href ? (
            <a key={`${logo.src}-${i}`} href={logo.href} target="_blank" rel="noreferrer" aria-label={`Visit ${logo.alt || "client"} website`}>
              {img}
            </a>
          ) : (
            <span key={`${logo.src}-${i}`}>{img}</span>
          );
        })}
      </div>
    );
  }

  if (p.clientLogo) {
    const imgs = (
      <>
        <img src={p.clientLogo} alt={`${p.client} logo`} className={`${logoClass()} ${p.clientLogoDark ? "dark:hidden" : ""}`} />
        {p.clientLogoDark ? (
          <img src={p.clientLogoDark} alt={`${p.client} logo`} className={`hidden ${logoClass()} dark:block`} />
        ) : null}
      </>
    );
    return (
      <div className="flex min-h-9 items-center">
        {p.clientWebsite ? (
          <a href={p.clientWebsite} target="_blank" rel="noreferrer" aria-label={`Visit ${p.client} website`} className="inline-flex items-center">
            {imgs}
          </a>
        ) : (
          imgs
        )}
      </div>
    );
  }

  return <p className="text-base font-semibold leading-snug">{p.client}</p>;
}

export default function CaseStudyLayout({
  projectId,
  project,
  p,
  labels,
  clientLabel,
  backLabel,
  letsTalkLabel,
  galleryRef,
  renderRichText,
  isPdfHref,
  isVideoHref,
  nextProject,
  onExitToPortfolio,
}: CaseStudyLayoutProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const mockups: any[] = project.deviceMockups ?? (project.deviceMockup ? [project.deviceMockup] : []);
  const hasGallery = (p.gallery?.length ?? 0) + (p.galleryDesktop?.length ?? 0) + (p.galleryMobile?.length ?? 0) > 0;

  // One piece of media shown inside the story, between Challenge and Solution:
  // a video if the project has one, otherwise a picture that is not the cover.
  const featured = useMemo(() => {
    if (p.solutionAsideImage) return { kind: "image" as const, src: p.solutionAsideImage as string, title: undefined as string | undefined, poster: undefined as string | undefined };
    const pool = [...(p.gallery ?? []), ...(p.galleryDesktop ?? [])].map((item: any) =>
      typeof item === "string" ? { src: item } : item
    );
    const video = pool.find((item: any) => item?.src && (item.type === "video" || isVideoHref(item.src)));
    if (video) return { kind: "video" as const, src: video.src as string, title: video.title as string | undefined, poster: video.poster as string | undefined };
    const image = pool.find(
      (item: any) => item?.src && (!item.type || item.type === "image") && IMAGE_RE.test(item.src) && item.src !== p.image
    );
    if (image) return { kind: "image" as const, src: image.src as string, title: image.title as string | undefined, poster: undefined };
    return null;
  }, [p, isVideoHref]);

  // The sections this project actually has, in reading order (numbers follow).
  const sections = useMemo(() => {
    const list: { id: string; title: string }[] = [
      { id: "overview", title: labels.overview },
      { id: "challenge", title: labels.challenge },
      { id: "solution", title: labels.solution },
      { id: "impact", title: labels.impactResults },
    ];
    if (p.ethics) list.push({ id: "ethics", title: labels.ethics });
    if (mockups.length) list.push({ id: "prototype", title: mockups[0]?.title || labels.prototypePreview });
    if (hasGallery) list.push({ id: "gallery", title: labels.projectGallery });
    return list.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") }));
  }, [labels, p.ethics, mockups, hasGallery]);

  const num = (id: string) => sections.find((s) => s.id === id)?.number ?? "";

  // Highlight the section being read in the side outline.
  const [activeId, setActiveId] = useState("overview");
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const primaryAction = p.primaryActionHref ? (
    isPdfHref(p.primaryActionHref) ? (
      <Button
        size="lg"
        className="gap-2 rounded-full"
        onClick={() => {
          trackEvent("project_action_click", { location: "project_detail_hero", action: p.primaryActionLabel || "primary_action", project_id: projectId, type: "document" });
          galleryRef.current?.openBySrc(p.primaryActionHref, { title: p.primaryActionLabel || "Project Report" });
        }}
      >
        <ExternalLink size={18} /> {p.primaryActionLabel || "View Live Project"}
      </Button>
    ) : (
      <a
        href={p.primaryActionHref}
        target={p.primaryActionDownload ? undefined : "_blank"}
        rel={p.primaryActionDownload ? undefined : "noreferrer"}
        download={p.primaryActionDownload ? true : undefined}
        onClick={() =>
          trackEvent("project_action_click", {
            location: "project_detail_hero",
            action: p.primaryActionLabel || "primary_action",
            project_id: projectId,
            type: p.primaryActionDownload ? "download" : "external_link",
          })
        }
      >
        <Button size="lg" className="gap-2 rounded-full">
          <ExternalLink size={18} /> {p.primaryActionLabel || "View Live Project"}
        </Button>
      </a>
    )
  ) : null;

  const demoAction = p.demoVideoSrc ? (
    <Button
      size="lg"
      variant="outline"
      className="gap-2 rounded-full bg-transparent"
      onClick={() => {
        const demoIsVideo = isVideoHref(p.demoVideoSrc);
        trackEvent("project_action_click", { location: "project_detail_hero", action: p.demoVideoLabel || "demo_media", project_id: projectId, type: demoIsVideo ? "video" : "document" });
        galleryRef.current?.openBySrc(p.demoVideoSrc, {
          alt: demoIsVideo ? `${p.title} demo video` : `${p.title} project report`,
          poster: demoIsVideo ? p.demoVideoPoster : undefined,
          title: p.demoVideoLabel || undefined,
        });
      }}
    >
      {isVideoHref(p.demoVideoSrc) ? <Play size={18} /> : <ExternalLink size={18} />}
      {p.demoVideoLabel || "Watch Demo Video"}
    </Button>
  ) : null;

  return (
    <div className="case-study">
      {/* Reading progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-primary rtl:origin-right"
        style={{ scaleX: reduce ? scrollYProgress : progress }}
      />

      {/* ───────── Hero ───────── */}
      <header className="relative">
        {/* Glow starts at the very top of the page (behind the floating nav), so there is no visible edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-16 h-[600px] md:-top-20 bg-[radial-gradient(60%_60%_at_20%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)] rtl:bg-[radial-gradient(60%_60%_at_80%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)]"
        />
        <div className="container relative pt-10 md:pt-16">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              onClick={() => trackEvent("nav_click", { location: "project_detail_hero", destination: "/portfolio" })}
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {backLabel}
            </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            {p.tags.map((tag: string) => (
              <span key={tag} className="rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-foreground/80">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-5 max-w-4xl font-heading text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-balance md:text-6xl lg:text-[4.5rem] rtl:leading-[1.25] rtl:tracking-normal">
            {p.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-[1.375rem]">{p.subtitle}</p>

          {primaryAction || demoAction ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryAction}
              {demoAction}
            </div>
          ) : null}

          {/* Facts */}
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-y border-border py-8 md:grid-cols-4">
            <div>
              <dt className={eyebrow}>{clientLabel}</dt>
              <dd className="mt-3"><ClientMark p={p} project={project} /></dd>
            </div>
            <div>
              <dt className={eyebrow}>{labels.year}</dt>
              <dd className="mt-3 text-base font-semibold">{p.year}</dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className={eyebrow}>{labels.myRole}</dt>
              <dd className="mt-3 text-base font-semibold leading-snug">{p.role}</dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className={eyebrow}>{labels.toolsUsed}</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {p.tools.map((tool: string) => (
                  <span key={tool} className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[0.8125rem] text-foreground/85">
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* Cover: shown as it is, no dark layer on top */}
        <div className="container mt-10 md:mt-14">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-[0_24px_48px_-12px_rgba(15,15,15,0.18)] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.6)]">
            <img src={p.image} alt={p.title} className="aspect-[16/9] max-h-[78vh] w-full object-cover" />
          </div>
        </div>
      </header>

      {/* ───────── Story ───────── */}
      <div className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] xl:gap-20">
          {/* Outline (desktop) */}
          <aside className="hidden lg:block">
            <nav className="sticky top-32" aria-label={labels.onThisPage || "On this page"}>
              <p className={eyebrow}>{labels.onThisPage || "On this page"}</p>
              <ol className="mt-5 space-y-1 border-s border-border">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(s.id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                      }}
                      className={`-ms-px flex gap-3 border-s-2 py-1.5 ps-4 text-sm transition-colors ${
                        activeId === s.id
                          ? "border-primary font-semibold text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span className="tabular-nums text-primary/80">{s.number}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 max-w-[46rem]">
            {/* Overview */}
            <section id="overview" className="scroll-mt-32">
              <Reveal>
                <SectionHeading number={num("overview")} title={labels.overview} />
                <div className={`${prose} [&>p:first-child]:text-[1.1875rem] [&>p:first-child]:leading-relaxed [&>p:first-child]:text-foreground md:[&>p:first-child]:text-[1.375rem]`}>
                  {renderRichText(p.description)}
                </div>
                {p.overviewLinkHref ? (
                  <a
                    href={p.overviewLinkHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:text-primary/80"
                    onClick={() => trackEvent("external_link_click", { location: "project_overview", project_id: projectId })}
                  >
                    <span>{p.overviewLinkLabel || p.overviewLinkHref}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </Reveal>
            </section>

            {/* Challenge */}
            <section id="challenge" className="mt-12 scroll-mt-32 border-t border-border pt-12 md:mt-14 md:pt-14">
              <Reveal>
                <SectionHeading number={num("challenge")} title={labels.challenge} />
                <div className={prose}>{renderRichText(p.challenge)}</div>
              </Reveal>
            </section>

            {/* A picture inside the story */}
            {featured ? (
              <Reveal className="mt-12 md:mt-14">
                <figure>
                  {featured.kind === "video" ? (
                    <div className="overflow-hidden rounded-2xl border border-border bg-black">
                      <video
                        src={featured.poster ? featured.src : `${featured.src}#t=1`}
                        poster={featured.poster}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full bg-black object-contain"
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="group block w-full overflow-hidden rounded-2xl border border-border bg-muted"
                      onClick={() => galleryRef.current?.openBySrc(featured.src, { title: featured.title })}
                    >
                      <img
                        src={featured.src}
                        alt={featured.title || p.title}
                        loading="lazy"
                        className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </button>
                  )}
                  {featured.title ? (
                    <figcaption className="mt-3 text-sm text-muted-foreground">{featured.title}</figcaption>
                  ) : null}
                </figure>
              </Reveal>
            ) : null}

            {/* Solution */}
            <section id="solution" className="mt-12 scroll-mt-32 border-t border-border pt-12 md:mt-14 md:pt-14">
              <Reveal>
                <SectionHeading number={num("solution")} title={labels.solution} />
                <div className={prose}>{renderRichText(p.solution)}</div>
              </Reveal>

              {Array.isArray(p.solutionSections) && p.solutionSections.length > 0 ? (
                <Reveal className="mt-10">
                  <h3 className="mb-5 font-heading text-xl font-semibold">{labels.solutionBreakdown}</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {p.solutionSections.map((section: { title: string; body: string }, i: number) => (
                      <div key={`${section.title}-${i}`} className="rounded-xl border border-border bg-card p-6">
                        <h4 className="mb-3 font-semibold">{section.title}</h4>
                        <div className={`${prose} !text-base`}>{renderRichText(section.body)}</div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              ) : null}
            </section>

            {/* Impact */}
            <section id="impact" className="mt-12 scroll-mt-32 border-t border-border pt-12 md:mt-14 md:pt-14">
              <Reveal>
                <SectionHeading number={num("impact")} title={labels.impactResults} />
                <div className="rounded-xl border border-border border-s-4 border-s-primary bg-card p-6 md:p-8">
                  <div className={prose}>{renderRichText(p.impact)}</div>
                </div>
                {p.metrics?.length ? (
                  <div className="mt-8">
                    <p className={eyebrow}>{labels.coreEngineeringMetrics || "Core Engineering Metrics"}</p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {p.metrics.map((metric: string) => (
                        <li key={metric} className="rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed">
                          {metric}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </Reveal>
            </section>

            {/* Ethics */}
            {p.ethics ? (
              <section id="ethics" className="mt-12 scroll-mt-32 border-t border-border pt-12 md:mt-14 md:pt-14">
                <Reveal>
                  <SectionHeading number={num("ethics")} title={labels.ethics} />
                  <div className={prose}>{renderRichText(p.ethics)}</div>
                </Reveal>
              </section>
            ) : null}

            {/* Prototype(s) */}
            {mockups.length ? (
              <section id="prototype" className="mt-12 scroll-mt-32 border-t border-border pt-12 md:mt-14 md:pt-14">
                {mockups.map((mockup: any, index: number) => (
                  <Reveal key={index} className={index > 0 ? "mt-16" : ""}>
                    {index === 0 ? (
                      <SectionHeading number={num("prototype")} title={mockup.title || labels.prototypePreview} />
                    ) : (
                      <h3 className="mb-7 font-heading text-2xl font-semibold">{mockup.title || labels.prototypePreview}</h3>
                    )}
                    <div className="rounded-2xl border border-border bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_70%)] px-4 py-10 md:px-10">
                      <DeviceMockup
                        type={mockup.type}
                        mode={mockup.mode}
                        orientation={mockup.orientation}
                        images={mockup.images}
                        iframeSrc={mockup.iframeSrc}
                        iframeTitle={mockup.iframeTitle}
                        showArrows={mockup.showArrows}
                        allowFullscreen={mockup.allowFullscreen}
                        enableTilt={mockup.enableTilt}
                        imageFit={mockup.imageFit}
                        screenAspectRatio={mockup.screenAspectRatio}
                        hideNotch={mockup.hideNotch}
                        disableEmbeddedNavigation={mockup.disableEmbeddedNavigation}
                        interactiveHref={mockup.interactiveHref}
                        requireInteractionToggle={mockup.requireInteractionToggle}
                        deferIframeUntilPlay={mockup.deferIframeUntilPlay}
                        backClosesPrototype={mockup.backClosesPrototype}
                        showExitNav={mockup.showExitNav}
                        onExitToPortfolio={onExitToPortfolio}
                      />
                    </div>
                  </Reveal>
                ))}
              </section>
            ) : null}
          </div>
        </div>
      </div>

      {/* ───────── Gallery (full width) ───────── */}
      {hasGallery ? (
        <section id="gallery" className="scroll-mt-28 border-t border-border bg-secondary/30 py-16 md:py-24">
          <div className="container space-y-14">
            <SectionHeading number={num("gallery")} title={labels.projectGallery} />
            {p.gallery?.length ? (
              <ProjectGallery
                ref={galleryRef}
                items={p.gallery as ProjectGalleryMedia[]}
                fallbackPoster={p.image}
                sectionLabels={labels.gallerySections}
                columns={3}
              />
            ) : null}
            {p.galleryDesktop?.length ? (
              <div className="space-y-6">
                <h3 className="font-heading text-2xl font-semibold">{labels.desktopExperience || "Desktop Experience"}</h3>
                <ProjectGallery items={p.galleryDesktop as ProjectGalleryMedia[]} fallbackPoster={p.image} columns={3} />
              </div>
            ) : null}
            {p.galleryMobile?.length ? (
              <div className="space-y-6">
                <h3 className="font-heading text-2xl font-semibold">{labels.mobileExperience || "Mobile Experience"}</h3>
                <ProjectGallery items={p.galleryMobile as ProjectGalleryMedia[]} fallbackPoster={p.image} thumbnailOrientation="portrait" columns={3} />
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ───────── Ending: next project + contact ───────── */}
      <section className="container py-20 md:py-24">
        <div className="grid gap-6 lg:grid-cols-5">
          {nextProject ? (
            <Link href={`/portfolio/${nextProject.id}`} className="group relative col-span-1 flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl border border-border lg:col-span-3"
                onClick={() => trackEvent("nav_click", { location: "project_detail_next", destination: `/portfolio/${nextProject.id}` })}
              >
                <img src={nextProject.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="relative p-7 md:p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70 rtl:normal-case rtl:tracking-normal rtl:text-sm">
                    {labels.nextProject || "Next project"}
                  </p>
                  <p className="mt-2 flex items-center gap-3 font-heading text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl rtl:tracking-normal">
                    {nextProject.title}
                    <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </p>
                </div>
              </Link>
          ) : null}

          <div className={`flex flex-col justify-between gap-8 rounded-2xl border border-border bg-card p-7 md:p-9 ${nextProject ? "lg:col-span-2" : "lg:col-span-5"}`}>
            <div>
              <p className="font-heading text-2xl font-semibold tracking-[-0.02em] md:text-3xl rtl:tracking-normal">{labels.ctaTitle || "Like what you see?"}</p>
              {labels.ctaText ? <p className="mt-3 leading-relaxed text-muted-foreground">{labels.ctaText}</p> : null}
            </div>
            <Link href="/contact" onClick={() => trackEvent("cta_click", { location: "project_detail_end", label: "lets_talk", destination: "/contact" })}>
                <Button size="lg" className="w-full gap-2 rounded-full sm:w-auto">
                  {letsTalkLabel}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
