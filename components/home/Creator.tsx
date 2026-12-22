import { Icon } from "@/components/ui/Icon";
import { creator } from "@/lib/site";

export function Creator() {
  return (
    <section id="creator" aria-labelledby="creator-title" className="section">
      <div className="page grid gap-x-8 gap-y-8 md:grid-cols-12">
        <p className="label md:col-span-3 md:pt-3">
          <span className="text-accent">06</span>
          <span aria-hidden="true"> — </span>
          Beyond work
        </p>

        <div className="md:col-span-9">
          <h2 id="creator-title" className="h2 reveal max-w-[18ch]">
            {creator.line}
          </h2>
          <p className="lead reveal mt-5 max-w-[58ch]">{creator.body}</p>

          <ul className="mt-10">
            {creator.channels.map((channel) => (
              <li key={channel.label} className="reveal border-t border-border last:border-b">
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[9rem_1fr_auto]"
                >
                  <span className="label">{channel.label}</span>
                  <span className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
                    <span className="font-display text-2xl tracking-tight transition-colors duration-200 group-hover:text-accent">
                      {channel.handle}
                    </span>
                    <span className="mt-0.5 block text-[0.9375rem] text-muted">{channel.about}</span>
                  </span>
                  <Icon name="arrow-up-right" className="arrow-target text-muted transition-transform duration-200" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
