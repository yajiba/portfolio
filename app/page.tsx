import { BrandLockup } from "@/components/ui/brand-lockup";
import { Container } from "@/components/layout/container";
import { Navigation } from "@/components/layout/navigation";
import { Intro } from "@/components/sections/intro";
import { Career } from "@/components/sections/career";
import { Work } from "@/components/sections/work";
import { Background } from "@/components/sections/background";
import { Heading } from "@/components/ui/heading";
import { ExternalIcon } from "@/components/ui/external-icon";
import { profile } from "@/content/profile";

function Brand() {
  return (
    <a href="#top">
      <BrandLockup />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header id="top" className="relative border-b border-line">
        <Container>
          <div className="flex items-center justify-between py-2.5">
            <Brand />
            <Navigation />
            <a href="#contact" className="hidden rounded-sm bg-ink px-5 py-3 text-sm font-bold text-surface hover:bg-accent lg:block">Let’s talk</a>
          </div>
        </Container>
      </header>
      <main id="main">
        <Intro />
        <Work />
        <Career />
        <Background />
        <section id="contact" className="dark-band py-section">
          <Container>
            <div className="grid items-end gap-12 md:grid-cols-[3fr_2fr]">
              <div>
                <Heading label="Get in touch" dark accent="meaningful.">Let’s build something<br /></Heading>
                <p className="my-6 max-w-md text-forest-muted">Interested in collaborating on software, education, research, or digital transformation?</p>
                <a className="button bg-forest-accent text-ink hover:bg-on-forest" href={`mailto:${profile.email}`}>Send me an email</a>
              </div>
              <div className="divide-y divide-forest-muted/25">
                {[
                  ["Email", profile.email, `mailto:${profile.email}`],
                  ["GitHub", "yajiba", profile.github],
                  ["Technology solutions", "APMEX IT Solutions", profile.company],
                  ["Facebook", "APMEX IT Solutions", profile.companyFacebook],
                ].map(([label, name, url]) => (
                  <a className="block py-4 font-semibold hover:underline hover:underline-offset-4" key={label} href={url}>
                    <span className="mb-1 block text-sm font-normal text-forest-muted">{label}</span>
                    {name} {url.startsWith("https://") && <ExternalIcon />}
                  </a>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <footer className="dark-band border-t border-forest-muted/35 bg-forest-card">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm">
            <Brand />
            <p>© {new Date().getFullYear()} Rogene A. Abijay</p>
            <a href="#top" className="py-3">Back to top ↑</a>
          </div>
        </Container>
      </footer>
    </>
  );
}
