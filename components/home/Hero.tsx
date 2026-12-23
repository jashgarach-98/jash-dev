import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/site/Logo";
import { Portrait } from "@/components/site/Portrait";
import { asset, facts, profile, socials } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="page pb-14 pt-10 md:pb-20 md:pt-16 lg:pt-20">
      {/* Mobile: byline and round portrait share the first row, headline runs
          full width beneath. From md up the portrait becomes the right-hand
          column and carries the name and designation as its caption. */}
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-8 md:grid-cols-12 md:items-start md:gap-x-8">
        <div className="md:hidden">
          <p className="text-lg font-medium leading-snug">{profile.name}</p>
          <p className="mt-0.5 text-muted">
            {profile.role} <span aria-hidden="true">·</span> {profile.focus}
          </p>
        </div>

        <figure className="w-28 sm:w-36 md:col-span-4 md:col-start-9 md:row-start-1 md:w-full md:max-w-[21rem] md:justify-self-end md:pt-3">
          {/* The logo sits on the rim of the portrait, centered on the circle's
              lower-right edge, with a background ring to lift it off the photo. */}
          <div className="relative">
            <Portrait
              variant="headshot"
              priority
              sizes="(min-width: 1216px) 336px, (min-width: 768px) 30vw, 144px"
              alt="Portrait of Jash Garach"
              className="aspect-square h-auto w-full rounded-full bg-surface object-cover ring-1 ring-border ring-offset-4 ring-offset-background md:ring-offset-[6px]"
            />
            <Logo className="absolute bottom-[3.5%] right-[3.5%] w-[22%] rounded-[22%] ring-[3px] ring-background md:ring-4" />
          </div>
          <figcaption className="mt-7 hidden text-center md:block">
            <span className="block text-lg font-medium leading-snug">{profile.name}</span>
            {/* Stacked on narrow columns so the designation never breaks mid-phrase. */}
            <span className="mt-0.5 block text-muted">
              <span className="block lg:inline">{profile.role}</span>
              <span aria-hidden="true" className="hidden lg:inline"> · </span>
              <span className="block lg:inline">{profile.focus}</span>
            </span>
            <span className="label mt-3 hidden lg:block">
              {profile.location} <span aria-hidden="true">·</span> {profile.employer}
            </span>
          </figcaption>
        </figure>

        <div className="col-span-2 md:col-span-7 md:col-start-1 md:row-start-1">
          <h1 id="hero-title" className="h1">
            {profile.headline}
          </h1>
          <p className="lead mt-6 max-w-[54ch] md:mt-8">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
            <a href="#work" className="btn-primary">
              View my work
            </a>
            <a href={asset(profile.resume)} download className="btn-secondary">
              <Icon name="download" />
              Download résumé
            </a>
            <a href="#contact" className="btn border-transparent px-2 text-foreground">
              <span className="link">Contact</span>
              <Icon name="arrow-right" className="arrow-target transition-transform duration-200" />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]" aria-label="Elsewhere">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors duration-200 hover:text-foreground"
                >
                  {social.label}
                  <Icon name="arrow-up-right" size={14} className="arrow ml-1 align-[-1px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-px border-y border-border bg-border md:mt-20 lg:grid-cols-4">
        {facts.map((fact, i) => (
          <div
            key={fact.label}
            className={`bg-background py-5 pr-4 ${i % 2 === 1 ? "pl-5" : ""} ${i === 2 ? "lg:pl-5" : ""}`}
          >
            <dt className="label">{fact.label}</dt>
            <dd className="mt-2">
              <span className="block font-medium leading-snug">{fact.value}</span>
              <span className="block text-sm text-muted">{fact.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
