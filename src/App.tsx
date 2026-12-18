import { useEffect, useRef, useState } from "react";
import SiteFooter from "./SiteFooter";

type ViewMode = "grid" | "list";

type Project = {
  name: string;
  discipline: string;
  image?: string;
  imageClass?: string;
  background: string;
  // Which part of the wide hero image the square card shows (CSS object-position).
  imagePosition?: string;
  // Extra list-view thumbnails from the case study, shown after the hero image.
  thumbs?: string[];
  // Page opened when the project is clicked, if it has one.
  href?: string;
};

// Square thumbnails cut from each case study's images.
const thumbs = (slug: string) => [1, 2, 3].map((n) => `/assets/thumbs/${slug}-${n}.jpg`);

// Card images are the projects' hero images; each card shows a square crop of it.
const projects: Project[] = [
  {
    name: "Moonrider",
    discipline: "Product Design",
    image: "/assets/cards/moonrider-hero.jpg",
    imageClass: "project-image--cover",
    background: "#9a948c",
    thumbs: thumbs("moonrider"),
    href: "/moonrider",
  },
  {
    name: "School Jam",
    discipline: "UX/UI Design",
    image: "/assets/cards/school-jam-hero.jpg",
    imageClass: "project-image--cover",
    background: "#d4ebe5",
    thumbs: thumbs("school-jam"),
    href: "/school-jam",
  },
  {
    name: "La Plata",
    discipline: "Product Design",
    image: "/assets/cards/la-plata-hero.jpg",
    imageClass: "project-image--cover",
    background: "#e6e6e6",
    thumbs: thumbs("la-plata"),
    href: "/la-plata",
  },
  {
    name: "Pinpoint",
    discipline: "Branding & Product",
    image: "/assets/cards/pinpoint-hero.jpg",
    imageClass: "project-image--cover",
    background: "#e6e6e6",
    thumbs: thumbs("pinpoint"),
    href: "/pinpoint",
  },
  {
    name: "Mojubá Capoeira",
    discipline: "Graphic Design",
    image: "/assets/cards/mojuba-card.jpg",
    imageClass: "project-image--cover",
    background: "#000000",
    thumbs: thumbs("mojuba"),
    href: "/mojuba",
  },
  {
    name: "COMING SOON",
    discipline: "Product Design",
    background: "#e6e6e6",
  },
];

// Covers the whole card/row so any click opens the project page.
function ProjectLink({ project }: { project: Project }) {
  if (!project.href) return null;
  return (
    <a aria-label={`${project.name} case study`} className="project-link" href={project.href} />
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" style={{ backgroundColor: project.background }}>
      <ProjectLink project={project} />
      {project.image ? (
        <img
          alt={`${project.name} project`}
          className={`project-image ${project.imageClass ?? ""}`}
          src={project.image}
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
        />
      ) : null}
      <div className="project-caption">
        <div className="project-label">
          <h2>{project.name}</h2>
          <p>{project.discipline}</p>
        </div>
      </div>
    </article>
  );
}

// Each list row shows 4 thumbnails: the project's hero image, then its extra thumbs.
// Any missing ones (e.g. Coming soon) stay as grey placeholders.
const LIST_THUMBNAILS = 4;

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="project-row">
      <ProjectLink project={project} />
      <div className="project-row-info">
        <h3>{project.name}</h3>
        <p>{project.discipline}</p>
      </div>
      <div className="project-row-media">
        {Array.from({ length: LIST_THUMBNAILS }, (_, index) => {
          const image = index === 0 ? project.image : project.thumbs?.[index - 1];
          return (
            <div
              className="project-thumb"
              key={index}
              style={image ? { backgroundColor: project.background } : undefined}
            >
              {image ? (
                <img
                  alt={index === 0 ? `${project.name} project` : ""}
                  loading="lazy"
                  src={image}
                  style={index === 0 && project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </article>
  );
}

// The first 3 projects are case studies; the rest are other projects.
const listGroups = [
  { title: "Case studies", projects: projects.slice(0, 3) },
  { title: "Other projects", projects: projects.slice(3) },
];

function ProjectList() {
  return (
    <div className="project-list">
      {listGroups.map((group) => (
        <div key={group.title}>
          <p className="project-list-header">{group.title}</p>
          {group.projects.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      ))}
    </div>
  );
}

const TITLE_MAX_SIZE = 298;

// Scales the header name so "EVA CALDAS" always fits the available width, then
// spreads the two words so their letters line up with the nav buttons on the
// left and "Barcelona" on the right.
function FitTitle({ children }: { children: string }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const text = textRef.current;
    if (!title || !text) return;

    const fit = () => {
      // Measure the name at its natural width, without the spreading.
      text.classList.add("is-measuring");
      const styles = getComputedStyle(title);
      const available =
        title.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      // Measure at a reference size, then scale so the full name fits.
      title.style.setProperty("--title-size", "100px");
      const measured = text.getBoundingClientRect().width;
      if (!measured || available <= 0) {
        text.classList.remove("is-measuring");
        return;
      }
      let size = Math.min(TITLE_MAX_SIZE, (100 * available) / measured);
      title.style.setProperty("--title-size", `${size}px`);
      // Second pass: letter-spacing is in px, so it does not scale with font-size.
      const remeasured = text.getBoundingClientRect().width;
      size = Math.min(TITLE_MAX_SIZE, (size * available) / remeasured);
      title.style.setProperty("--title-size", `${Math.floor(size) - 1}px`);
      text.classList.remove("is-measuring");
    };

    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  const [first, last] = children.split("\u00a0\u00a0");
  return (
    <h1 ref={titleRef}>
      <span className="title-text" ref={textRef}>
        <span className="title-word">{first}</span>
        {"\u00a0\u00a0"}
        <span className="title-word">{last}</span>
      </span>
    </h1>
  );
}

// Lines the About text up under the "L" of "Caldas" in the header name, when the
// text still fits on the right of it. Otherwise it keeps its default place.
function useAlignIntroUnderL() {
  useEffect(() => {
    const align = () => {
      const intro = document.querySelector<HTMLElement>(".intro");
      const text = intro?.querySelector<HTMLElement>("p");
      const word = document.querySelectorAll<HTMLElement>(".site-header .title-word")[1];
      const node = word?.firstChild;
      if (!intro || !text || !node || node.nodeType !== Node.TEXT_NODE) return;
      const index = (node.textContent ?? "").search(/l/i);
      if (index < 0) return;
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const letterLeft = range.getBoundingClientRect().left;
      const box = intro.getBoundingClientRect();
      const styles = getComputedStyle(intro);
      const contentLeft = box.left + parseFloat(styles.paddingLeft);
      const contentRight = box.right - parseFloat(styles.paddingRight);
      text.style.marginLeft = "";
      intro.style.justifyContent = "";
      if (letterLeft + text.offsetWidth <= contentRight) {
        intro.style.justifyContent = "flex-start";
        text.style.marginLeft = `${letterLeft - contentLeft}px`;
      }
    };
    // Run after the name has been resized to fit.
    const schedule = () => requestAnimationFrame(() => requestAnimationFrame(align));
    schedule();
    document.fonts?.ready.then(schedule);
    const header = document.querySelector(".site-header");
    const observer = new ResizeObserver(schedule);
    if (header) observer.observe(header);
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const [view, setView] = useState<ViewMode>("grid");
  useAlignIntroUnderL();

  return (
    <div className="site-shell">
      <header className="site-header">
        <FitTitle>{"Eva\u00a0\u00a0Caldas"}</FitTitle>
        <div className="nav-row">
          <nav aria-label="Primary navigation">
            <a aria-current="page" className="active" href="#work">
              Work
            </a>
            <a href="/play">Play</a>
            <a href="/about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <p>Barcelona</p>
        </div>
      </header>

      <main>
        <section className="intro" id="about" aria-labelledby="intro-heading">
          <h2 className="sr-only" id="intro-heading">
            About
          </h2>
          <p>
            <span>Designer and Researcher, </span>
            <span>
              with a background in graphic{" "}
            </span>
            <span>
              and a focus<br className="intro-br" /> on ethical design
            </span>
          </p>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-heading">
          <h2 className="sr-only" id="work-heading">
            Selected work
          </h2>
          <div className="view-switcher" role="group" aria-label="Project view">
            <button
              aria-pressed={view === "grid"}
              className={view === "grid" ? "selected" : ""}
              onClick={() => setView("grid")}
              type="button"
            >
              <img alt="" src="/assets/5749c.svg" />
              <span>Grid</span>
              <span className="switcher-spacer" />
            </button>
            <button
              aria-pressed={view === "list"}
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
              type="button"
            >
              <span className="switcher-spacer" />
              <span>List</span>
              <img alt="" src="/assets/a140f.svg" />
            </button>
          </div>

          {view === "grid" ? (
            <div className="project-groups">
              {listGroups.map((group) => (
                <div key={group.title}>
                  <p className="project-list-header">{group.title}</p>
                  <div className="projects projects--grid">
                    {group.projects.map((project) => (
                      <ProjectCard key={project.name} project={project} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <ProjectList />
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
