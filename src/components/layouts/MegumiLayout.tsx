import Image from "next/image";
import { contactLinks, futureProject, profile, projects } from "@/content/portfolio";
import { themes } from "@/content/themes";
import { HorizontalTrack } from "@/components/shared/HorizontalTrack";
import { ImageText, MaskedHeading } from "@/components/shared/MaskedHeading";
import { PortraitStage } from "@/components/shared/PortraitStage";
import { FutureCard, ProjectCard } from "@/components/shared/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import { ThemeScope } from "@/components/shared/ThemeScope";
import { cn } from "@/lib/utils";

const IMG = {
  portrait: "/images/megumi/shadow-portrait-1600.webp",
  eye: "/images/megumi/eye-1400.webp",
  plate: "/images/megumi/plate-800.webp",
} as const;

const PAD = "px-5 sm:px-10 lg:px-[6vw]";

/* Decorative layered slabs: the "shadow panels" of this experience. */
const PANEL_BG = "border border-line bg-linear-to-b from-panel via-panel to-bg";

/* Megumi: shadow panels. Layered slabs rise out of midnight blue behind each section. */
export function MegumiLayout() {
  return (
    <ThemeScope theme={themes.megumi} page className="relative overflow-hidden">
      <main id="content">
        <Hero />
        <Profile />
        <Projects />
        <Contact />
      </main>
    </ThemeScope>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <PortraitStage
        src={IMG.portrait}
        alt="Megumi Fushiguro in dark clothes with white divine dogs and shadow wolves around him"
        sizes="(min-width: 1024px) 62vw, 100vw"
        objectPosition="56% 34%"
        priority
        scrollFade
        className="absolute inset-x-0 top-0 -z-10 h-[52svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[62%]"
      >
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/25 to-transparent" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-bg via-bg/35 to-transparent lg:block" />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_62%_38%,transparent_30%,rgba(5,8,19,0.72)_100%)]" />
      </PortraitStage>

      {/* Layered panels rising over the portrait, driven by pure CSS. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_72%_18%,color-mix(in_srgb,var(--accent)_24%,transparent),transparent_58%)]" />
        <div className="absolute bottom-[-12%] right-[6%] hidden h-[88%] w-[38%] -skew-x-6 border border-line bg-panel/25 sm:block">
          <div className="absolute inset-x-0 top-0 h-px bg-accent/50" />
        </div>
        <div className="absolute bottom-[-8%] right-[16%] hidden h-[70%] w-[34%] skew-x-6 border border-line bg-panel/20 sm:block">
          <div className="absolute inset-x-0 top-0 h-px bg-accent/30" />
        </div>
        <div className="absolute bottom-[-10%] right-[25%] hidden h-[54%] w-[28%] -skew-x-3 border border-line bg-panel/15 lg:block">
          <div className="absolute inset-x-0 top-0 h-px bg-accent/20" />
        </div>
      </div>

      <div className={`relative z-10 mx-auto w-full max-w-[1500px] pb-28 pt-[48svh] lg:pb-24 lg:pt-16 ${PAD}`}>
        <Reveal className="mb-6 flex items-center gap-3 text-sm text-muted">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          {themes.megumi.layoutName}
        </Reveal>

        <MaskedHeading
          as="h1"
          lines={[themes.megumi.name]}
          immediate
          delay={120}
          className="font-display text-[clamp(3.25rem,19vw,10rem)] font-black uppercase leading-[0.9] tracking-tight lg:text-[clamp(7rem,17vw,16rem)]"
        />

        <div className="mt-8 grid gap-10 border-t border-line pt-8 lg:grid-cols-12 lg:items-start">
          <Reveal delay={300} className="lg:col-span-6">
            <p className="max-w-[26ch] text-2xl leading-snug sm:text-3xl">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="bg-strong px-6 py-3 font-semibold text-on-strong transition-colors hover:bg-accent hover:text-bg">
                View projects
              </a>
              <a href="#contact" className="border border-line px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent">
                Contact
              </a>
            </div>
          </Reveal>

          <Reveal delay={480} className="lg:col-span-5 lg:col-start-8">
            <dl className="grid grid-cols-[7.5rem_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-muted">Name</dt>
              <dd>{profile.name}</dd>
              <dt className="text-muted">Alias</dt>
              <dd>{profile.alias}</dd>
              <dt className="text-muted">Location</dt>
              <dd>{profile.location}</dd>
              {profile.availability.trim() ? (
                <>
                  <dt className="text-muted">Availability</dt>
                  <dd>{profile.availability}</dd>
                </>
              ) : null}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section id="profile" className={`relative overflow-hidden border-t border-line py-24 lg:py-36 ${PAD}`}>
      {/* Offset panel layers behind the about copy. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className={cn("absolute right-[3%] top-16 hidden h-[78%] w-[56%] max-w-[720px] lg:block", PANEL_BG)} />
        <div className={cn("absolute right-[7%] top-24 hidden h-[78%] w-[56%] max-w-[720px] lg:block", PANEL_BG)} />
      </div>

      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <figure className="brackets relative mx-auto aspect-square w-full max-w-[400px] lg:mx-0">
            <i />
            <i />
            <i />
            <i />
            <Image
              src={IMG.plate}
              alt="Megumi Fushiguro in a dark uniform with one hand raised, the city behind him"
              fill
              sizes="(min-width: 1024px) 400px, 80vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-bg/70 via-transparent to-transparent" />
          </figure>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal className="mb-4 text-sm text-muted">01 — Background</Reveal>
          <MaskedHeading
            lines={["About"]}
            className="font-display text-7xl font-black uppercase leading-[0.9] lg:text-8xl"
          />

          <Reveal delay={150} className="mt-8 space-y-5 text-lg leading-relaxed">
            {profile.about.map((p, i) => (
              <p key={i} className="max-w-[62ch] text-fg/90">{p}</p>
            ))}
          </Reveal>

          <Reveal delay={260} className="mt-12 border-t border-line pt-6">
            <h3 className="text-sm text-muted">Skills</h3>
            <ul className="mt-4 flex min-w-0 flex-wrap gap-2.5 text-[0.95rem]">
              {profile.skills.map((s, i) => (
                <li key={`${s}-${i}`} className="max-w-full break-words border border-line bg-panel/70 px-4 py-1.5">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <HorizontalTrack
      id="projects"
      label="Projects"
      className="border-t border-line py-20 lg:py-0"
      header={
        <div className={`pb-8 lg:pb-6 ${PAD}`}>
          <ImageText
            text="Projects"
            src={IMG.eye}
            position="52% 34%"
            tint="linear-gradient(180deg, rgba(5,8,19,.32), rgba(5,8,19,.12))"
            className="font-display text-[clamp(2.75rem,15vw,7rem)] font-black uppercase leading-[0.95] lg:text-[clamp(5rem,10vw,10rem)]"
          />
          <p className="mt-3 max-w-[48ch] text-muted">Keep scrolling to move through the projects, or swipe on a touch screen.</p>
        </div>
      }
    >
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
      {futureProject ? <FutureCard title={futureProject.title} text={futureProject.text} /> : null}
    </HorizontalTrack>
  );
}

function Contact() {
  return (
    <section id="contact" className={`relative overflow-hidden border-t border-line pb-32 pt-24 lg:pt-36 ${PAD}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className={cn("absolute right-[2%] top-1/2 hidden h-[70%] w-[40%] -translate-y-1/2 -skew-x-6 lg:block", PANEL_BG)} />
      </div>

      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-12 lg:items-end">
        <MaskedHeading
          lines={["Get in", "touch"]}
          className="font-display text-[clamp(4.5rem,18vw,8rem)] font-black uppercase leading-[0.9] lg:col-span-5 lg:text-[clamp(5rem,9vw,9rem)]"
        />
        <ul className="divide-y divide-line border-y border-line lg:col-span-7">
          {contactLinks.filter((link) => link.href).map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5 text-xl transition-colors hover:text-accent"
              >
                <span className="text-muted group-hover:text-accent">{l.label}</span>
                <span className="break-all underline decoration-accent decoration-2 underline-offset-4">{l.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-16 max-w-[1300px] text-sm text-muted">© {new Date().getFullYear()} {profile.name}</p>
    </section>
  );
}
