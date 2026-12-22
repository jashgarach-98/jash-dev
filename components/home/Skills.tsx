import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/lib/site";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="page">
        <SectionHeading
          id="skills-title"
          index="03"
          label="Technical skills"
          title="The stack I reach for, and what each part is for."
        />

        <dl className="mt-12 md:mt-16">
          {skills.map((group) => (
            <div
              key={group.group}
              className="reveal grid gap-x-8 gap-y-3 border-t border-border py-7 md:grid-cols-12 md:py-8"
            >
              <dt className="md:col-span-4">
                <span className="block font-display text-[1.375rem] leading-tight tracking-tight">
                  {group.group}
                </span>
                <span className="mt-2 block max-w-[34ch] text-[0.9375rem] text-muted">
                  {group.note}
                </span>
              </dt>
              <dd className="md:col-span-8">
                <ul className="flex flex-wrap gap-x-2 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[3px] border border-border px-3 py-1.5 text-[0.9375rem] leading-tight"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
