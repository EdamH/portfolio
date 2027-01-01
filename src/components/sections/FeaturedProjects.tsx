import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects } from "@/lib/data";
import { PROJECT_DETAILS } from "@/lib/project-details";
import { ArrowRightIcon, GitHubIcon } from "@/components/ui/Icons";
import CountUp from "@/components/ui/CountUp";
import type { Project } from "@/lib/types";



function cover(slug: string) {
  // First 16:9 shot; tall (long-page) shots don't crop well into a card.
  return PROJECT_DETAILS[slug]?.screenshots?.find((s) => s.span !== "tall");
}

function Cover({ slug, sizes }: { slug: string; sizes: string }) {
  const shot = cover(slug);
  if (!shot) return null;
  return (
    <div className="relative aspect-video bg-surface saturate-[0.80] overflow-hidden border border-card-border">
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={sizes}
        className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]"
        style={{ objectFit: shot.fit ?? "cover" }}
      />
      <div className="absolute inset-0 bg-accent/10 mix-blend-overlay pointer-events-none" />
    </div>
  );
}

function TopCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="group border border-card-border border-l-2 border-l-accent bg-card hover:bg-card-hover transition-colors duration-300">
      {/* Screenshot, full width */}
      <Link href={`/projects/${project.slug}`} aria-label={`${project.title} case study`} className="block p-3 md:p-4 pb-0 md:pb-0">
        <Cover slug={project.slug} sizes="(max-width: 1200px) 100vw, 1100px" />
      </Link>

      <div className="p-6 md:p-8 lg:p-10">
        {/* Title row */}
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-6">
          <span className="font-mono text-accent text-sm">{num}</span>
          <Link href={`/projects/${project.slug}`}>
            <h3 className="font-serif italic text-3xl md:text-4xl text-foreground hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </Link>
          <span className="font-mono text-xs tracking-wide uppercase px-2 py-0.5 border border-card-border text-muted">
            {project.subtitle}
          </span>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          {/* Left: lead + links */}
          <div className="md:col-span-5 flex flex-col">
            <p className="text-base md:text-lg text-muted leading-relaxed mb-6">{project.summary ?? project.angle}</p>
            <div className="mt-auto flex flex-wrap items-center gap-5">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-sm text-accent hover:underline underline-offset-4"
              >
                Read the case study
                <ArrowRightIcon size={14} />
              </Link>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors duration-300"
                >
                  <GitHubIcon size={14} />
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Right: stats + points */}
          <div className="md:col-span-7">
            {project.stats && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 mb-5 border-b border-card-border font-mono">
                {project.stats.map((s) => (
                  <div key={s.label}>
                    <CountUp value={s.value} className="text-accent text-2xl font-semibold" />
                    <div className="text-muted text-xs mt-1 leading-snug">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
            <ul className="space-y-2.5">
              {(project.keyPoints ?? []).map((p) => (
                <li key={p} className="flex items-start gap-2 text-muted text-sm">
                  <span className="text-accent mt-px shrink-0">→</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const hasCover = !!cover(project.slug);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col border border-card-border bg-card hover:bg-card-hover hover:border-accent/50 transition-colors duration-300"
    >
      {hasCover ? (
        <Cover slug={project.slug} sizes="(max-width: 768px) 100vw, 360px" />
      ) : (
        <div className="aspect-video border border-card-border bg-surface flex flex-col justify-center gap-1 px-6 font-mono">
          {project.stats?.slice(0, 2).map((s) => (
            <div key={s.label}>
              <span className="text-accent text-2xl font-semibold">{s.value}</span>
              <span className="text-muted text-xs ml-2">{s.label}</span>
            </div>
          ))}
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-baseline gap-3 mb-1">
          <span className="font-mono text-accent text-xs">{num}</span>
          <h3 className="font-serif italic text-xl text-foreground group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
        </div>
        <p className="text-sm text-muted mb-4">{project.subtitle}</p>
        {project.stats && (
          <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs mb-4">
            {project.stats.slice(0, 2).map((s) => (
              <span key={s.label}>
                <span className="text-accent font-semibold">{s.value}</span>
                <span className="text-muted ml-1">{s.label}</span>
              </span>
            ))}
          </div>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 font-mono text-xs text-muted group-hover:text-accent transition-colors duration-300">
          Case study
          <ArrowRightIcon size={12} />
        </span>
      </div>
    </Link>
  );
}

function BandCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group sm:col-span-2 lg:col-span-3 grid md:grid-cols-12 gap-6 items-center border border-card-border bg-card hover:bg-card-hover hover:border-accent/50 transition-colors duration-300 p-6 md:p-8"
    >
      <div className="md:col-span-5">
        <div className="flex items-baseline gap-3 mb-1">
          <span className="font-mono text-accent text-xs">{num}</span>
          <h3 className="font-serif italic text-2xl text-foreground group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
        </div>
        <p className="text-sm text-muted mb-4">{project.subtitle}</p>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted group-hover:text-accent transition-colors duration-300">
          Case study
          <ArrowRightIcon size={12} />
        </span>
      </div>
      <div className="md:col-span-7 grid grid-cols-2 gap-6 font-mono">
        {project.stats?.slice(0, 4).map((s) => (
          <div key={s.label}>
            <CountUp value={s.value} className="text-accent text-3xl font-semibold" />
            <div className="text-muted text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </Link>
  );
}

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();
  const top = projects.filter((p) => p.keyPoints?.length);
  const others = projects.filter((p) => !p.keyPoints?.length);
  // Projects without a screenshot become a full-width band after the first row.
  const withCover = others.filter((p) => cover(p.slug));
  const bands = others.filter((p) => !cover(p.slug));
  const rest = [...withCover.slice(0, 3), ...bands, ...withCover.slice(3)];

  return (
    <section id="projects" className="section-padding border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 md:mb-16">
          <span className="font-mono text-accent text-sm tracking-wider uppercase">
            // Projects
          </span>
          <h2 className="font-serif italic text-4xl mt-2 text-foreground">Featured Work</h2>
        </div>

        <div className="space-y-8 md:space-y-10">
          {top.map((p, i) => (
            <TopCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="mt-16 mb-6 flex items-baseline justify-between">
          <span className="font-mono text-accent text-sm tracking-wider uppercase">
            // More work
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) =>
            cover(p.slug) ? (
              <CompactCard key={p.slug} project={p} index={i + top.length} />
            ) : (
              <BandCard key={p.slug} project={p} index={i + top.length} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
