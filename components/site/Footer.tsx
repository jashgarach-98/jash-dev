import Link from "next/link";
import { profile, socials } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="page flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            {profile.role} · {profile.focus} · {profile.location}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className="link">
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${profile.email}`} className="link">
              Email
            </a>
          </li>
          <li>
            <Link href="/blog" className="link">
              Writing
            </Link>
          </li>
        </ul>
      </div>

      <div className="page">
        <div className="flex flex-col gap-1 border-t border-border py-5 sm:flex-row sm:justify-between">
          <p className="label">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="label">Set in Fraunces &amp; Geist · No trackers</p>
        </div>
      </div>
    </footer>
  );
}
