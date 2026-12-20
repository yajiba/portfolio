import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { profile, type TrainingActivity } from "@/content/profile";

const trainingMonth = new Intl.DateTimeFormat("en-US", {
  month: "short", year: "numeric", timeZone: "UTC",
});
const fullDate = new Intl.DateTimeFormat("en-US", {
  month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
});

function TrainingList({ activities }: { activities: readonly TrainingActivity[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {activities.map(({ title, shortTitle, date, endDate, organizer, delivery, hours }) => (
        <li key={title} className="py-4">
          <p className="font-semibold" title={title}>{shortTitle ?? title}</p>
          {(organizer || delivery) && (
            <p className="mt-1 text-sm text-muted">{[organizer, delivery].filter(Boolean).join(" · ")}</p>
          )}
          <p className="mt-1 text-sm text-muted tabular-nums">
            {endDate
              ? fullDate.formatRange(new Date(date), new Date(endDate))
              : <time dateTime={date}>{trainingMonth.format(new Date(date))}</time>}
            {hours !== null && ` · ${hours} hours`}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Background() {
  const { education, teaching, expertise, engagements } = profile;
  const activities = education.development;
  const totalHours = activities.reduce((sum, activity) => sum + (activity.hours ?? 0), 0);
  const remaining = activities.filter((activity) => !activity.featured);
  return (
    <>
      <section id="expertise" className="py-section">
        <Container>
          <div className="section-head">
            <Heading label="Technical expertise" accent="experience.">From architecture<br />to</Heading>
            <p className="text-muted">A practical toolkit shaped by industry work, product development and the classroom.</p>
          </div>
          <div className="grid gap-px rounded-md border border-line bg-line md:grid-cols-2">
            {expertise.map(([title, summary, tools], index) => (
              <article key={title} className="bg-canvas p-6 lg:p-9">
                <span aria-hidden="true" className="mb-4 grid size-11 place-items-center rounded-sm bg-mat font-bold text-accent">{["</>", "✥", "▤", "◉"][index]}</span>
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="my-4 leading-relaxed text-muted">{summary}</p>
                <p className="tags text-muted">{tools.map((tool) => <span key={tool}>{tool}</span>)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section id="education" className="bg-subtle py-section">
        <Container>
          <div className="split">
            <div>
              <Heading label="Education & Professional Development" accent="stops.">Learning never<br /></Heading>
              <div className="mt-9 border-y border-line py-6">
                <h3 className="mb-2 text-2xl font-semibold text-balance">{education.degree}</h3>
                <p className="text-muted">{education.institution} · {education.location}</p>
                <p className="mt-1 text-sm font-medium text-accent">{education.year}</p>
              </div>
              <h3 className="mt-6 mb-2 font-semibold">Teaching focus</h3>
              <p className="leading-relaxed text-muted">{new Intl.ListFormat("en-US").format(teaching)}.</p>
              <h3 className="mt-6 mb-2 font-semibold">Academic leadership</h3>
              <p className="leading-relaxed text-muted">{education.leadership}</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Professional development</h3>
              <p className="mt-2 mb-5 text-muted">
                {activities.length} activities · <strong className="text-accent">{totalHours} documented training hours</strong>
              </p>
              <TrainingList activities={activities.filter((activity) => activity.featured)} />
              {remaining.length > 0 && (
                <details className="group">
                  <summary className="disclosure text-accent hover:underline hover:underline-offset-4">
                    <span className="group-open:hidden">View all training activities ({activities.length})</span>
                    <span className="hidden group-open:inline">Show fewer training activities</span>
                  </summary>
                  <TrainingList activities={remaining} />
                </details>
              )}
            </div>
          </div>
          <section aria-labelledby="engagements" className="mt-10 border-t border-line pt-8">
            <h3 id="engagements" className="mb-5 text-2xl font-semibold">Professional engagements</h3>
            <div className="split divide-y divide-line md:divide-y-0">
              {engagements.map((item) => (
                <article key={item.title} className="not-first:pt-6 md:not-first:pt-0">
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-accent">{item.type}</span> ·{" "}
                    <time dateTime={item.date}>{fullDate.format(new Date(item.date))}</time>
                  </p>
                  <h4 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted">{"organization" in item ? item.organization : item.focus}</p>
                  <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                </article>
              ))}
            </div>
          </section>
        </Container>
      </section>
    </>
  );
}
