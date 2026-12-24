import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjectsByCategory, splitTitle, type Project } from "@/lib/projects";
import { asset } from "@/lib/site";

function StoreLinks({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem]">
      {project.links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
            {link.label}
            <Icon name="arrow-up-right" size={14} className="arrow ml-1 align-[-1px]" />
            <span className="sr-only"> — {splitTitle(project.title).name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Full case entry — used for independently built products. */
function ProductEntry({ project, index }: { project: Project; index: number }) {
  const { name, tagline } = splitTitle(project.title);

  return (
    <article className="reveal grid gap-x-8 gap-y-6 border-t border-border py-10 md:grid-cols-12 md:py-14">
      <p className="label md:col-span-1 md:pt-2" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </p>

      <div className="md:col-span-4">
        <h4 className="h3">{name}</h4>
        {tagline && <p className="mt-1.5 text-muted">{tagline}</p>}
        <p className="label mt-5">
          {project.kind}
          {project.platform && project.platform !== "Android" ? ` · ${project.platform}` : ""}
        </p>
        <div className="mt-4">
          <StoreLinks project={project} />
        </div>
      </div>

      <div className="md:col-span-7">
        <p className="text-[1.0625rem] leading-relaxed md:text-lg">
          {project.problem ?? project.description}
        </p>

        {project.highlights && (
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-[0.9375rem] text-muted sm:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <dl className="mt-7 grid gap-x-8 gap-y-4 border-t border-border pt-5 text-[0.9375rem] sm:grid-cols-2">
          {project.stack && (
            <div>
              <dt className="label">Built with</dt>
              <dd className="mt-1.5">{project.stack.join(" · ")}</dd>
            </div>
          )}
          {project.role && (
            <div>
              <dt className="label">My role</dt>
              <dd className="mt-1.5">{project.role}</dd>
            </div>
          )}
        </dl>
      </div>

      {project.screenshots && project.screenshots.length > 0 && (
        <ul className="flex gap-4 overflow-x-auto pb-2 md:col-span-11 md:col-start-2">
          {project.screenshots.map((shot) => (
            <li key={shot.src} className="shrink-0">
              <img
                src={asset(shot.src)}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="h-80 w-auto rounded-[3px] border border-border"
              />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function Work() {
  const products = getProjectsByCategory("personal");
  const suite = getProjectsByCategory("fininfocom");

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="page">
        <SectionHeading
          id="work-title"
          index="01"
          label="Selected work"
          title="Apps in production, on real devices, in real hands."
        >
          {products.length} independent products I designed and shipped myself, and the{" "}
          {suite.length}-app hospitality suite I manage at Grafterr. Every one is live on Google
          Play or the App Store.
        </SectionHeading>

        <div className="mt-14 md:mt-20">
          <h3 className="label pb-4 text-foreground">Independent products</h3>
          {products.map((project, i) => (
            <ProductEntry key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Employer work: one shared context, then a compact index. */}
        <div className="mt-6 border-t border-foreground pt-10 md:pt-14">
          <div className="reveal grid gap-x-8 gap-y-5 md:grid-cols-12">
            <h3 className="label text-foreground md:col-span-3 md:pt-2">
              Fin Infocom × Grafterr
            </h3>
            <div className="md:col-span-9">
              <p className="h3 max-w-[26ch]">A hospitality suite that runs the whole restaurant floor.</p>
              <p className="mt-4 max-w-[62ch] text-muted">
                Commercial point-of-sale, tablet, kiosk and kitchen apps built for hospitality
                businesses. I manage the suite end to end as Product Manager, from roadmap and
                requirements to release, and still contribute as an Android and Flutter developer.
              </p>
            </div>
          </div>

          <ul className="mt-10">
            {suite.map((project) => {
              const { name } = splitTitle(project.title);
              return (
                <li
                  key={project.id}
                  className="reveal grid gap-x-8 gap-y-2 border-t border-border py-5 md:grid-cols-12 md:items-baseline"
                >
                  <h4 className="font-display text-xl tracking-tight md:col-span-3">{name}</h4>
                  <p className="label md:col-span-2">{project.kind}</p>
                  <p className="text-[0.9375rem] text-muted md:col-span-5">{project.description}</p>
                  <div className="md:col-span-2 md:justify-self-end">
                    <StoreLinks project={project} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
