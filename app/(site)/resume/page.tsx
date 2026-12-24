import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { getProjectsByCategory, splitTitle } from "@/lib/projects";
import { about, asset, experience, ogImage, profile, siteUrl, skills, socials } from "@/lib/site";

const description = `Résumé of ${profile.name} — ${profile.role}, ${profile.focus}. 5+ years in mobile, from Android and Flutter engineering to end-to-end product management.`;

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "profile",
    url: "./",
    title: `Résumé — ${profile.name}`,
    description,
    images: [ogImage],
  },
};

const contactLinks = [
  { label: profile.email, href: `mailto:${profile.email}` },
  ...socials
    .filter((social) => social.label === "LinkedIn" || social.label === "GitHub")
    .map((social) => ({ label: social.href.replace("https://", "").replace("www.", ""), href: social.href })),
  { label: siteUrl.replace("https://", ""), href: `${siteUrl}/` },
];

function Heading({ children }: { children: string }) {
  return <h2 className="label border-b border-border pb-2 text-foreground">{children}</h2>;
}

export default function ResumePage() {
  const products = getProjectsByCategory("personal");
  const suite = getProjectsByCategory("fininfocom");

  return (
    <div className="page pb-20 pt-10 md:pb-28 md:pt-14 print:p-0">
      <div className="mx-auto max-w-[52rem]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6 print:hidden">
          <p className="label">Résumé</p>
          <a href={asset(profile.resume)} download className="btn-primary">
            <Icon name="download" />
            Download PDF
          </a>
        </div>

        <header>
          <h1 className="h2">{profile.name}</h1>
          <p className="mt-2 text-lg">
            {profile.role} · {profile.focus}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-muted print:text-[0.8125rem]">
            <li>{profile.location}</li>
            {contactLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link break-all">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <section className="mt-9 print:mt-6">
          <Heading>Profile</Heading>
          <p className="mt-3 max-w-[70ch]">
            Product manager and software engineer with 5+ years in mobile. Currently managing
            point-of-sale, kiosk and kitchen products for the hospitality industry end to end at{" "}
            {profile.employer}, alongside hands-on Android and Flutter development; previously led
            an Android team at Grow Solutions. Independently designs, builds and publishes offline-first Android apps on
            Google Play.
          </p>
        </section>

        <section className="mt-9 print:mt-6">
          <Heading>Experience</Heading>
          {experience.map((company) => (
            <div key={company.company} className="mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-lg font-medium">
                  {company.company} <span className="font-normal text-muted">— {company.location}</span>
                </h3>
                <p className="label">{company.period}</p>
              </div>
              <p className="mt-1 text-[0.9375rem] text-muted">{company.summary}</p>
              {company.roles.map((role) => (
                <div key={role.title} className="mt-4 break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h4 className="font-medium">{role.title}</h4>
                    <p className="text-sm text-muted">{role.period}</p>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.9375rem] marker:text-muted">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </section>

        <section className="mt-9 break-inside-avoid print:mt-6">
          <Heading>Skills</Heading>
          <dl className="mt-4 space-y-2.5 text-[0.9375rem]">
            {skills.map((group) => (
              <div key={group.group} className="grid gap-x-6 sm:grid-cols-[12rem_1fr] print:grid-cols-[11rem_1fr]">
                <dt className="font-medium">{group.group}</dt>
                <dd className="text-muted">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-9 print:mt-6">
          <Heading>Selected projects</Heading>
          <ul className="mt-4 space-y-3 text-[0.9375rem]">
            {products.map((project) => {
              const { name, tagline } = splitTitle(project.title);
              return (
                <li key={project.id} className="break-inside-avoid">
                  <span className="font-medium">{name}</span>
                  {tagline && <span className="text-muted"> — {tagline}</span>}
                  <span className="text-muted"> · {project.kind}</span>
                  {project.stack && <span className="block text-muted">{project.stack.join(", ")}</span>}
                  <a href={project.links[0].href} className="link break-all text-sm">
                    {project.links[0].href.replace("https://", "")}
                  </a>
                </li>
              );
            })}
            <li className="break-inside-avoid">
              <span className="font-medium">Grafterr hospitality suite</span>
              <span className="text-muted"> · Fin Infocom × Grafterr</span>
              <span className="block text-muted">
                {suite.map((project) => splitTitle(project.title).name).join(", ")}
              </span>
            </li>
          </ul>
        </section>

        <section className="mt-9 break-inside-avoid print:mt-6">
          <Heading>Education</Heading>
          <p className="mt-3">{about.education}</p>
        </section>
      </div>
    </div>
  );
}
