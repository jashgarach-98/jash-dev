import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/home/ContactForm";
import { asset, profile, socials } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="page grid gap-x-8 gap-y-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="label">
            <span className="text-accent">08</span>
            <span aria-hidden="true"> — </span>
            Contact
          </p>
          <h2 id="contact-title" className="h1 mt-5 max-w-[12ch]">
            Have a role or a project in mind?
          </h2>
          <p className="lead mt-6 max-w-[44ch]">
            I&apos;m open to conversations about product management, Android and Flutter roles, and
            mobile products worth building. A short note is enough to start.
          </p>

          <dl className="mt-10 border-t border-border">
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 border-b border-border py-4">
              <dt className="label">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="link break-all">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 border-b border-border py-4">
              <dt className="label">Résumé</dt>
              <dd>
                <a href={asset(profile.resume)} download className="link">
                  Download PDF
                  <Icon name="download" size={15} className="ml-1.5 inline align-[-2px]" />
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 border-b border-border py-4">
              <dt className="label">Elsewhere</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a href={social.href} target="_blank" rel="noopener noreferrer" className="link">
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-10">
          <h3 className="font-display text-2xl tracking-tight">Send a message</h3>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
