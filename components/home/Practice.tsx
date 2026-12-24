import { SectionHeading } from "@/components/ui/SectionHeading";
import { practice } from "@/lib/site";

export function Practice() {
  return (
    <section id="practice" aria-labelledby="practice-title" className="section">
      <div className="page">
        <SectionHeading id="practice-title" index="06" label="AI & innovation" title={practice.title}>
          {practice.lead}
        </SectionHeading>

        <div className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-12">
          <ol className="grid gap-x-8 sm:grid-cols-2 md:col-span-9 md:col-start-4">
            {practice.items.map((item, i) => (
              <li key={item.title} className="reveal border-t border-border py-6">
                <p className="label" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-[1.375rem] leading-tight tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-muted">{item.body}</p>
              </li>
            ))}
          </ol>

          <div className="reveal border-t border-border pt-6 md:col-span-9 md:col-start-4">
            <h3 className="label">Currently exploring</h3>
            <p className="mt-2">{practice.watching.join(" · ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
