import { Portrait } from "@/components/site/Portrait";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, profile } from "@/lib/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="page">
        <SectionHeading id="about-title" index="03" label="About" title={about.title} />

        <div className="mt-12 grid gap-x-8 gap-y-10 md:mt-16 md:grid-cols-12">
          <aside className="reveal md:col-span-3">
            <Portrait
              variant="full"
              sizes="(min-width: 768px) 22vw, 176px"
              alt="Jash Garach in a navy blazer and white shirt, wearing glasses"
              className="aspect-[4/5] h-auto w-44 rounded-[3px] bg-surface object-cover md:w-full md:max-w-[15rem]"
            />
            <dl className="mt-6 space-y-4 text-[0.9375rem]">
              <div>
                <dt className="label">Education</dt>
                <dd className="mt-1">{about.education}</dd>
              </div>
              <div>
                <dt className="label">Based in</dt>
                <dd className="mt-1">{profile.location}</dd>
              </div>
              <div>
                <dt className="label">Working style</dt>
                <dd className="mt-1">{about.traits.join(", ")}</dd>
              </div>
            </dl>
          </aside>

          <div className="md:col-span-9">
            <div className="reveal max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.7] md:text-lg md:leading-[1.7]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 md:mt-16">
              <h3 className="label text-foreground">How I work</h3>
              <ol className="mt-4 grid gap-x-8 md:grid-cols-3">
                {about.principles.map((principle, i) => (
                  <li key={principle.title} className="reveal border-t border-border py-5">
                    <p className="label" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h4 className="mt-3 font-display text-xl tracking-tight">{principle.title}</h4>
                    <p className="mt-2 text-[0.9375rem] text-muted">{principle.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
