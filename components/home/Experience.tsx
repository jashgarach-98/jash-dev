import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, socials } from "@/lib/site";

const linkedin = socials.find((social) => social.label === "LinkedIn");

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="page">
        <SectionHeading
          id="experience-title"
          index="05"
          label="Experience"
          title="From Android developer to team lead to product manager."
        >
          5+ years across two companies and two cities, growing from core Android work into team
          leadership, cross-platform development and product management.
        </SectionHeading>

        <div className="mt-12 md:mt-16">
          {experience.map((company) => (
            <article
              key={company.company}
              className="grid gap-x-8 gap-y-8 border-t border-foreground py-10 md:grid-cols-12 md:py-12"
            >
              <header className="reveal md:col-span-4">
                <h3 className="h3">{company.company}</h3>
                <p className="label mt-3">
                  {company.location} <span aria-hidden="true">·</span> {company.period}
                </p>
                <p className="mt-4 max-w-[38ch] text-[0.9375rem] text-muted">{company.summary}</p>
                <p className="mt-4 text-[0.9375rem]">
                  <span className="sr-only">Technologies: </span>
                  {company.stack.join(" · ")}
                </p>
              </header>

              <ol className="md:col-span-8">
                {company.roles.map((role) => (
                  <li
                    key={role.title}
                    className="reveal border-t border-border py-6 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="text-lg font-medium leading-snug">{role.title}</h4>
                      <p className="label">{role.period}</p>
                    </div>
                    <ul className="mt-3 max-w-[64ch] space-y-2 text-muted">
                      {role.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>

        {linkedin && (
          <p className="border-t border-border pt-6">
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="link">
              Full profile on LinkedIn
              <Icon name="arrow-up-right" size={14} className="arrow ml-1 align-[-1px]" />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
