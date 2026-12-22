import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="page py-24 md:py-36">
        <p className="label">404</p>
        <h1 className="h1 mt-5 max-w-[14ch]">This page isn&apos;t here.</h1>
        <p className="lead mt-6 max-w-[48ch]">
          The link may be out of date, or the address has a typo. Everything on the site is
          reachable from the home page.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/blog" className="btn-secondary">
            Read the writing
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
