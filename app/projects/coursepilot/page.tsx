import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import Story from "@/content/case-studies/coursepilot.mdx";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

const project = projects.find((item) => item.slug === "coursepilot")!;

export const metadata = {
  title: `${project.name} case study`,
  description: `${project.summary} ${project.application}`,
};

export default function CoursePilotPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-2 py-3">
            <Link className="flex items-center gap-2 font-bold" href="/">
              <Image src="/brand/ja.png" width={48} height={48} alt="" />{profile.name}
            </Link>
            <Link href="/#work" className="py-3 text-sm font-semibold text-accent">← Selected work</Link>
          </div>
        </Container>
      </header>
      <main>
        <article>
          <Container>
            <div className="split items-center py-section">
              <div>
                <p className="text-sm font-semibold text-accent">{project.category}</p>
                <h1 className="my-5 text-display">{project.name}</h1>
                <p className="max-w-lg text-xl leading-relaxed text-muted">{project.summary}</p>
                <p className="tags mt-6">{project.tools.split(" · ").map((tool) => <span key={tool}>{tool}</span>)}</p>
              </div>
              <figure>
                <Image src={project.image} alt={project.imageAlt} width={1672} height={941}
                  sizes="(min-width: 1300px) 576px, (min-width: 768px) 45vw, 92vw" preload className="rounded-lg" />
                <figcaption className="mt-2 text-sm text-muted">CoursePilot promotional artwork</figcaption>
              </figure>
            </div>
          </Container>
          <div className="bg-subtle py-section">
            <Container>
              <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
                <div className="max-w-prose"><Story /></div>
                <figure className="max-w-xl lg:sticky lg:top-8">
                  <a href="/projects/coursepilot-conflicts.png" className="block rounded-md">
                    <Image src="/projects/coursepilot-conflicts.png" width={1071} height={1007}
                      alt="Open full-size view of CoursePilot flagging two selected courses with overlapping times"
                      sizes="(min-width: 1024px) 40vw, 92vw" className="rounded-md border border-line" />
                  </a>
                  <figcaption className="mt-4 text-sm leading-relaxed text-muted">
                    The public conflict checker highlights the two courses that overlap and lists their meeting times. Example from CoursePilot’s public materials.
                  </figcaption>
                </figure>
              </div>
            </Container>
          </div>
          <footer className="dark-band py-section">
            <Container>
              <p className="mb-4 text-sm font-semibold tracking-widest text-forest-muted uppercase">Campus use</p>
              <h2 className="max-w-4xl">{project.application}</h2>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a href={project.url} className="button bg-forest-accent text-ink hover:bg-on-forest">Visit {project.name} ↗</a>
                <Link href="/#work" className="py-3 underline underline-offset-4">Back to selected work</Link>
              </div>
            </Container>
          </footer>
        </article>
      </main>
    </>
  );
}
