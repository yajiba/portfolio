import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { experience } from "@/content/experience";

function Employer({ job }: { job: (typeof experience)[number] }) {
  return (
    <p className="text-base leading-snug font-semibold text-accent">
      {job.organization}
      {job.remote && <span className="inline-block pl-2 text-sm font-normal text-muted">· Remote</span>}
    </p>
  );
}

export function Career() {
  return (
    <section id="experience" className="bg-subtle py-section">
      <Container>
        <div className="section-head">
          <Heading label="Professional experience" accent="real work.">A career built<br />on</Heading>
          <p className="text-muted">My work spans web development, systems integration and IT education. Some roles overlapped as I moved from industry into teaching.</p>
        </div>
        <div className="hidden justify-between pb-4 text-sm text-muted lg:flex"><span>Role &amp; organization</span><span>Period</span></div>
        {experience.slice(0, 5).map((job, index) => (
          <article key={job.organization} className="grid grid-cols-1 gap-x-6 border-t border-line py-8 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_auto] lg:gap-x-8">
            <span aria-hidden="true" className={`row-span-3 hidden size-12 place-items-center rounded-md border border-line text-xl font-semibold md:grid ${index ? "bg-canvas text-accent" : "dark-band"}`}>{job.organization[0]}</span>
            <div>
              <Employer job={job} />
              <h3 className="mt-1.5 text-2xl leading-tight font-semibold text-balance lg:text-3xl">{job.role}</h3>
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm font-medium text-muted tabular-nums lg:row-span-2 lg:mt-0 lg:flex-col lg:items-end lg:text-base">{job.dates}
              {index === 0 && <span className="rounded-sm bg-mat px-2 py-1 text-sm font-semibold text-ink">Current</span>}
            </p>
            <div className="mt-4 max-w-[68ch]">
              <p className="leading-relaxed text-muted lg:text-[17px]">{job.scope}</p>
              <p className="tags mt-4 text-sm text-muted">{job.tags?.map((tag) => <span className="bg-canvas" key={tag}>{tag}</span>)}</p>
            </div>
          </article>
        ))}
        <details open className="mt-7 rounded-md border border-line bg-canvas">
          <summary className="disclosure p-5 text-xl sm:p-6">
            <span>Early career &amp; foundations<small className="mt-1 block text-sm font-normal text-muted">2012–2017 · Six roles, including internship</small></span>
          </summary>
          <div className="grid grid-cols-1 gap-px border-t border-line bg-line md:grid-cols-2">
            {experience.slice(5).map((job) => (
              <article key={job.organization} className="bg-canvas p-5 sm:p-6 lg:p-8">
                <Employer job={job} />
                <h3 className="mt-1.5 text-xl leading-tight font-semibold lg:text-2xl">{job.role}</h3>
                <p className="mt-2 text-sm text-muted tabular-nums">{job.dates}</p>
                <p className="mt-4 leading-relaxed text-muted">{job.scope}</p>
              </article>
            ))}
          </div>
        </details>
        <p className="mt-4 text-sm text-muted">September 2023 marks the start of my Faculty role. IT Program Head is my current academic responsibility.</p>
      </Container>
    </section>
  );
}
