import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Heading } from "@/components/ui/heading";
import { Headline } from "@/components/ui/headline";
import { JaMonogram } from "@/components/ui/ja-monogram";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

const highlights = [
  [`${new Date().getFullYear() - profile.careerStart}+`, "Years of career history"],
  [experience.filter((job) => !job.internship).length, "Professional roles"],
  [2, "Campuses using CoursePilot"],
  [projects.length, "Featured technology projects"],
];

export function Intro() {
  return (
    <>
      <Container>
        <div className="portrait-backdrop grid items-center gap-12 pt-section pb-14 md:grid-cols-[1.46fr_1fr] md:gap-[7%]">
          <div>
            <p className="mb-7 flex items-center gap-2 text-sm font-semibold text-muted">
              <span className="size-2 rounded-full bg-brand" />{profile.location}
            </p>
            <Headline lines={profile.headline} />
            <p className="mt-8 max-w-[37rem] text-lg leading-relaxed text-muted lg:text-[1.1875rem]">
              I’m <strong className="text-ink">Rogene “Jin” Abijay</strong> — {profile.identity}. {profile.introduction}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="button bg-forest text-on-forest hover:bg-accent active:bg-forest-card" href="#work">Explore my work</a>
              <a className="button border border-accent/80 hover:border-accent hover:bg-subtle active:bg-mat" href="#experience">View experience</a>
            </div>
          </div>
          <figure className="relative mx-auto w-[calc(100%-12px)] max-w-[440px] translate-x-1.5 rounded-sm bg-mat p-3 shadow-xl shadow-forest/10 before:pointer-events-none before:absolute before:-top-3 before:-left-3 before:h-full before:w-full before:rounded-sm before:border before:border-accent/45">
            <Image src="/portrait/rogene-abijay.webp" alt="Jin Abijay" width={660} height={840} preload unoptimized className="relative aspect-square w-full object-cover object-top" />
            <figcaption className="flex items-center justify-between px-1 pt-4 pb-2 text-sm">
              <div><strong>Rogene A. Abijay</strong><p className="text-[13px]">Software • Education • Innovation</p></div>
              <JaMonogram />
            </figcaption>
          </figure>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line py-5 text-sm text-muted">
          <span>Career since {profile.careerStart}</span>
          <span className="hidden md:block">Web development & university teaching</span>
          <a href="#about" className="font-semibold text-accent">Discover my story ↓</a>
        </div>
      </Container>
      <div className="dark-band py-8">
        <Container>
          <dl className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
            {highlights.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-2 pr-3 even:border-l even:border-forest-muted/30 even:pl-5 md:not-first:border-l md:not-first:border-forest-muted/30 md:not-first:pl-7">
                <dt className="text-sm">{label}</dt>
                <dd className="font-editorial text-4xl text-forest-accent lg:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
      <section id="about" className="py-section">
        <Container>
          <div className="split">
            <Heading label="About me" accent="teach.">What I build<br />and what I</Heading>
            <div className="space-y-5">
              <p className="text-2xl tracking-tight lg:text-[1.7rem]">In the classroom and in my own projects, I start with a simple question. What would make this task easier for the person doing it?</p>
              {profile.story.map((text) => <p className="leading-relaxed text-muted" key={text}>{text}</p>)}
              <p className="tags"><span>Engineering</span><span>Education</span><span>Product innovation</span></p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
