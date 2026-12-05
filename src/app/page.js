import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { Hero } from "@/components/portfolio/Hero";
import { ExperienceExplorer } from "@/components/portfolio/ExperienceExplorer";
import { ProjectShowcase } from "@/components/portfolio/ProjectShowcase";
import { Reveal } from "@/components/portfolio/Reveal";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";
import Skills from "@/components/portfolio/Skills";
import { experience } from "@/content/experience";
import { portfolio } from "@/content/portfolio";
import work from "@/components/portfolio/work.module.css";
import site from "@/components/portfolio/site.module.css";


export default function Home() {
  const { person, storyPanels, projects, education } =
    portfolio;

  return (
    <main id="top">
      <header className={site.nav}>
        <a href="#top" className={site.brand}>
          Bhavani <strong>Nehra</strong>
        </a>
        <nav className={site.navLinks} aria-label="Primary">
          <a href="#how">How I work</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
        </nav>
        <div className={site.navEnd}>
          <a href="#contact" className={site.navContact}>
            Contact
          </a>
          <a href={person.resumeHref} className={site.navResume} download>
            Resume
          </a>
          <ThemeToggle />
        </div>
      </header>

      <Hero
        headline={person.headline}
        resumeHref={person.resumeHref}
      />

      {/* ─── HOW I WORK ───────────────────────────────────────── */}
      <section
        id="how"
        className={`${work.sec} ${work.secAlt}`}
        aria-labelledby="how-title"
      >
        <div className={work.inner}>
          <div className={site.howGrid}>
            <Reveal className={site.howIntro}>
              <h2 id="how-title" className={work.title}>
                Developer, designer and systems thinker. Built for real outcomes.
              </h2>
            </Reveal>
            <ol className={site.steps}>
              {storyPanels.map((panel, i) => (
                <Reveal as="li" key={panel.title} delay={i * 0.07} className={site.step}>
                  <h3>{panel.title}</h3>
                  <p>{panel.copy}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ─── WORK ─────────────────────────────────────────────── */}
      <section id="work" className={work.sec} aria-labelledby="work-title">
        <div className={work.inner}>
          <Reveal className={work.head}>
            <h2 id="work-title" className={work.title}>
              Six builds, each started from how people already work.
            </h2>
            <p className={work.lede}>
              Pick a project to see what shipped and what changed.
            </p>
          </Reveal>
          <ProjectShowcase projects={projects} />
        </div>
      </section>

      {/* ─── SKILLS ───────────────────────────────────────────── */}
      <section
        id="skills"
        className={`${work.sec} ${work.secAlt}`}
        aria-labelledby="skills-title"
      >
        <div className={work.inner}>
          <Reveal className={work.head}>
            <h2 id="skills-title" className={work.title}>
              Skills, with the projects that prove them.
            </h2>
          </Reveal>
          <Skills />
        </div>
      </section>

      {/* ─── EXPERIENCE ───────────────────────────────────────── */}
      <section id="experience" className={work.sec} aria-labelledby="experience-title">
        <div className={work.inner}>
          <Reveal className={work.head}>
            <h2 id="experience-title" className={work.title}>
              Experience across products, client teams and classrooms.
            </h2>
            <p className={work.lede}>
              Explore the roles, responsibilities and outcomes behind each project.
            </p>
          </Reveal>
          <ExperienceExplorer roles={experience} />
          <div className={site.eduWrap}>
            <h3>Education</h3>
            <ul className={site.eduList}>
              {education.map((item) => (
                <li key={item.title}>
                  <span className={site.eduYear}>{item.timeframe}</span>
                  <strong>{item.title}</strong>
                  <span>{item.school}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ──────────────────────────────────────────── */}
      <section
        id="contact"
        className={`${work.sec} ${work.secAlt}`}
        aria-labelledby="contact-title"
      >
        <div className={`${work.inner} ${site.contactGrid}`}>
          <Reveal className={site.contactIntro}>
            <h2 id="contact-title" className={work.title}>
              Let&apos;s build something valuable.
            </h2>
            <p className={work.lede}>{person.availability}</p>
            <ul className={site.contactLinks}>
              <li>
                <a href={`mailto:${person.email}`}>
                  <EnvelopeSimple size={22} aria-hidden="true" />
                  {person.email}
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/bhavaninehra" target="_blank" rel="noopener noreferrer">
                  <LinkedinLogo size={22} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/bunny1937" target="_blank" rel="noopener noreferrer">
                  <GithubLogo size={22} aria-hidden="true" />
                  GitHub
                </a>
              </li>
            </ul>
          </Reveal>
          <ContactForm resumeHref={person.resumeHref} />
        </div>
      </section>

      <footer className={site.footer}>
        <p>Bhavani Nehra. Full-stack developer, Kalyan, Maharashtra.</p>
        <a href="#top">Back to top</a>
      </footer>
    </main>
  );
}
