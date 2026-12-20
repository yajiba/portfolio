import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { ExternalIcon } from "@/components/ui/external-icon";
import { featuredProducts, researchProjects, type FeaturedProduct } from "@/content/projects";

function TechnologyTags({ tools }: { tools: string }) {
  return <p className="tags">{tools.split(" · ").map((tool) => <span key={tool}>{tool}</span>)}</p>;
}

function Product({ project }: { project: FeaturedProduct }) {
  return (
    <article className="project-panel grid overflow-hidden rounded-lg border md:grid-cols-2">
      <div className="grid place-items-center bg-forest p-3">
        <Image src={project.image} alt={project.imageAlt}
          width={1672} height={941} sizes="(min-width: 1300px) 576px, (min-width: 768px) 45vw, 90vw"
          className="w-full rounded-md shadow-lg" />
      </div>
      <div className="p-6 lg:px-8">
        <p className="text-sm font-semibold text-forest-muted">{project.category}</p>
        <h3 className="mt-2 text-3xl font-semibold lg:text-4xl">{project.name}</h3>
        <p className="my-3 leading-relaxed">{project.summary}</p>
        <dl className="mb-3 text-sm">
            {[
              ["Challenge", project.challenge],
              ["Approach", project.approach],
              ["Application", project.application],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 border-t border-forest-muted/35 py-2 sm:grid-cols-[6rem_1fr]">
                <dt className="font-semibold text-forest-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
        <TechnologyTags tools={project.tools} />
        {project.url && (
          <div className="mt-3 flex flex-wrap items-center gap-x-6">
            <a href={project.url} className="project-link mt-0 py-3">Explore {project.name} <ExternalIcon /></a>
            {project.facebook && (
              <a href={project.facebook} aria-label={`Facebook for ${project.name}`}
                className="py-3 text-sm font-medium text-forest-muted hover:text-on-forest hover:underline underline-offset-4">
                Facebook <ExternalIcon />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="dark-band py-section">
      <Container>
        <div className="section-head">
          <Heading dark label="Selected work" accent="makes a difference.">Software that<br /></Heading>
          <p className="text-forest-muted">Independent product development and applied experiments designed around real users, operational challenges and practical workflows.</p>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {featuredProducts.map((project) => <Product key={project.slug} project={project} />)}
        </div>
        <p className="mt-5 text-sm text-forest-muted">CoursePilot, MatchPoint and SENTRIX visuals are promotional materials.</p>
        <section aria-labelledby="research" className="mt-12">
          <h3 id="research" className="mb-5 text-2xl font-semibold">Research &amp; Exploration</h3>
          {researchProjects.map((project) => (
            <article key={project.slug} className="project-panel grid items-center gap-4 rounded-lg border p-6 md:grid-cols-[2fr_3fr] md:gap-8 lg:p-8">
              <a href={project.image} className="block rounded-md" aria-label={`View full-size ${project.name} preview`}>
                <Image src={project.image} alt={project.imageAlt} width={1672} height={941}
                  sizes="(min-width: 1300px) 441px, (min-width: 768px) 35vw, 90vw"
                  className="w-full rounded-md" />
              </a>
              <div>
                <p className="text-sm font-semibold text-forest-muted">{project.category}</p>
                <h4 className="mt-2 text-xl font-semibold tracking-tight">{project.name}</h4>
                <p className="my-4 max-w-prose leading-relaxed">{project.summary}</p>
                <TechnologyTags tools={project.tools} />
              </div>
            </article>
          ))}
        </section>
      </Container>
    </section>
  );
}
