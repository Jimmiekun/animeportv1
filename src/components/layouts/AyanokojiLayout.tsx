import Image from "next/image";
import { contactLinks, futureProject, profile, projects } from "@/content/portfolio";
import { themes } from "@/content/themes";
import { HorizontalTrack } from "@/components/shared/HorizontalTrack";
import { ImageText, MaskedHeading } from "@/components/shared/MaskedHeading";
import { PortraitStage } from "@/components/shared/PortraitStage";
import { FutureCard, ProjectCard } from "@/components/shared/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import { ThemeScope } from "@/components/shared/ThemeScope";

const IMG = {
  portrait: "/images/ayanokoji/gaze-portrait-1600.webp",
  eye: "/images/ayanokoji/eye-1800.webp",
  mask: "/images/ayanokoji/mask-720.webp",
} as const;

const PAD = "px-5 sm:px-10 lg:px-[6vw]";

/* Ayanokoji: classified dossier. Portrait right, name left, evidence plate, sideways case files. */
export function AyanokojiLayout() {
  return (
    <ThemeScope theme={themes.ayanokoji} page className="relative">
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
    <section className="grain relative isolate min-h-svh">
      <PortraitStage
        src={IMG.portrait}
        alt="Anime character with brown hair and red eyes, head lowered, staring at the viewer in front of a crimson curtain"
        sizes="(min-width: 1024px) 66vw, 100vw"
        objectPosition="50% 28%"
        priority
        scrollFade
        className="absolute inset-x-0 top-0 -z-10 h-[56svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[66%]"
      >
        {/* shadows: fade into the page on the text side and at the bottom */}
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/10 to-transparent" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-bg via-bg/25 to-transparent lg:block" />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_60%_40%,transparent_35%,rgba(8,3,4,0.7)_100%)]" />
      </PortraitStage>

      <div
        className={`relative z-10 mx-auto flex min-h-svh max-w-[1500px] flex-col justify-end pb-28 pt-[46svh] ${PAD} lg:justify-center lg:pb-24 lg:pt-16`}
      >
        <Reveal className="mb-5 flex items-center gap-3 text-sm text-muted">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          Personnel file
        </Reveal>

        <MaskedHeading
          as="h1"
          lines={[profile.name]}
          immediate
          delay={150}
          className="font-display text-[clamp(5rem,32vw,9rem)] font-black uppercase leading-[0.9] tracking-tight lg:text-[clamp(8rem,20vw,20rem)]"
        />

        <Reveal delay={450} className="mt-5 max-w-[30ch] text-xl leading-snug sm:text-2xl">
          <span className="redact">{profile.tagline}</span>
        </Reveal>

        <Reveal delay={700}>
          <dl className="mt-8 grid max-w-md grid-cols-[7.5rem_1fr] gap-x-4 gap-y-2 border-t border-line pt-5 text-sm">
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

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="bg-strong px-6 py-3 font-semibold text-on-strong transition-colors hover:bg-accent hover:text-bg">
              View projects
            </a>
            <a href="#contact" className="border border-line px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent">
              Contact
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section id="profile" className={`relative border-t border-line py-24 lg:py-36 ${PAD}`}>
      <div className="mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5 lg:pt-12">
          <figure className="brackets relative mx-auto aspect-square w-full max-w-[420px] lg:mx-0">
            <i />
            <i />
            <i />
            <i />
            <Image
              src={IMG.mask}
              alt="Red-lit anime character holding a cracked white mask beside one half of their face"
              fill
              sizes="(min-width: 1024px) 420px, 80vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-bg/60 via-transparent to-transparent" />
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <MaskedHeading lines={["About"]} className="font-display text-7xl font-black uppercase leading-[0.9] lg:text-9xl" />
          <Reveal delay={200} className="mt-8 max-w-[60ch] space-y-5 text-lg leading-relaxed">
            {profile.about.map((p, i) => (
              <p key={i} className="text-fg/90">{p}</p>
            ))}
          </Reveal>

          <Reveal delay={300} className="mt-12 border-t border-line pt-6">
            <h3 className="text-sm text-muted">Skills</h3>
            <ul className="mt-3 flex min-w-0 flex-wrap gap-2.5 text-[0.95rem]">
              {profile.skills.map((s, i) => (
                <li key={`${s}-${i}`} className="max-w-full break-words border border-line px-3 py-1">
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
            position="20% 45%"
            className="font-display text-[clamp(3rem,22vw,7rem)] font-black uppercase leading-[0.95] lg:text-[clamp(5rem,10vw,10rem)]"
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
    <section id="contact" className={`border-t border-line pb-32 pt-24 lg:pt-36 ${PAD}`}>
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
