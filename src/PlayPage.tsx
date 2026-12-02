import type { ReactNode } from "react";

// "AI Playground" page, opened from Play in the menu. Temporary design copied
// from the "Mi portafolio con IA" Figma prototype: three placeholder project
// blocks that reuse the Moonrider copy, to be replaced with the real projects.

const jaro = "font-['Jaro:Regular'] [font-variation-settings:'opsz'_6]";

type PlayProject = {
  name: string;
  // First section heading: the first block uses "OBJECTIVES", the rest "RESEARCH".
  sectionTitle: string;
  showTeam: boolean;
  // Set to false to hide the objectives/research section.
  showResearch?: boolean;
  // Text beside the project name; falls back to the placeholder intro.
  intro?: string;
  // Optional single image shown under the name and intro, before the grid.
  feature?: { src: string; alt: string };
  // Optional 3x3 image grid shown under the name and intro.
  images?: { src: string; alt: string }[];
  // Grey squares standing in for grid images that are still to come.
  placeholders?: number;
};

const processFiller =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

// Fashion collection: looks 1-10 from the Firefly series, without look 8, in grid order.
const fashionImages = [1, 2, 3, 4, 7, 9, 5, 6, 10].map((look, index) => ({
  src: `/assets/play/fashion-${look}.jpg`,
  alt: `Look ${index + 1} of the AI-generated fashion collection`,
}));

// Mermay series, in grid order (file numbers follow the order the images were made).
const mermayImages = [
  [3, "Mermaid waving through a submarine porthole"],
  [1, "Cartoon seahorse"],
  [2, "Mermaid's hand holding a shell-shaped phone next to a fish"],
  [4, "Merman in a white hat holding a sign that reads Salvem os botos"],
  [5, "Green anglerfish-like creature holding a glowing crystal"],
  [6, "Mermaid in sunglasses relaxing on a boat deck"],
  [9, "Merman photo decorated with stickers and washi tape"],
  [7, "Pixel-art mermaid and fish on an old computer screen"],
  [8, "Painting of a mermaid on a rock beside a mallard duck"],
].map(([file, alt]) => ({ src: `/assets/play/mermay-${file}.jpg`, alt: String(alt) }));

const projects: PlayProject[] = [
  {
    name: "Photoshoot from childhood sketches",
    sectionTitle: "OBJECTIVES",
    showTeam: false,
    showResearch: false,
    intro:
      "With the intention of mastering AI image generation, I created a mini fashion collection from some sketches I did when I was a teenager and very much into fashion design. I wanted to create something realistic in terms of materials but still had the essence of what I wanted to create at the time.",
    images: fashionImages,
  },
  { name: "Inktober next level", sectionTitle: "RESEARCH", showTeam: true, showResearch: false, images: mermayImages },
  {
    name: "Ideation for ceramics",
    sectionTitle: "RESEARCH",
    showTeam: true,
    showResearch: false,
    intro:
      'Used AI to create a ceramics collection on the theme "lactea" so I can easily visualize and communicate what I actually want to create in the workshop and save time while there.',
    feature: {
      src: "/assets/play/ceramic-milk-series.jpg",
      alt: "Ceramic milk series: cow-themed vases, planters, mugs, a teapot and a butter dish on a workshop table",
    },
    placeholders: 9,
  },
];

const intro =
  "Our app helps young wheelchair users enjoy the nightlife in Barcelona in a comfortable, safe and efficient way, allowing them to integrate with other young people and be free and independent.";

const objectives = [
  "Help people with disabilities enjoy nightlife in Barcelona",
  "Promote inclusive social spaces",
  "Create a network of information and verification in real time",
  "Create and inclusive, efficient and trustable tool",
  "Create an user experience adapted to the needs and preferences of the user",
];

const team =
  "We were a team of four designers with different levels of expertise. Each one took one of two research topics that we synchronised at several times. All of us together took decisions on the user experience, interactions and visual design.";

const methods = [
  [
    "Observation of people with disabilities on public transport, the street and what they have to say on social media.",
    "Interviews with people with temporary or permanent disabilities",
  ],
  [
    "Desk research, reports and talks from associations and communities that fight for accessibility",
    "Benchmarking of digital services that operate in the leisure sector or have accessibility functionalities.",
  ],
];

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className={`${jaro} text-[44px] uppercase leading-[1] text-black md:text-[64px]`}>{children}</h3>;
}

function Subtitle({ children }: { children: ReactNode }) {
  return <h4 className={`${jaro} text-[30px] leading-[1.1] text-black md:text-[52px]`}>{children}</h4>;
}

function ProjectBlock({ project }: { project: PlayProject }) {
  // Projects after the first get a generous top margin; the list draws one thin line between them.
  return (
    <article aria-label={project.name} className="flex flex-col not-first:pt-16 md:not-first:pt-[120px]">
      <div className="flex flex-col gap-6 md:flex-row md:justify-between md:gap-10">
        <h2 className={`${jaro} text-[56px] uppercase leading-[0.9] text-black md:text-[96px]`}>{project.name}</h2>
        {/* md:mt-[9px] lines the intro's capitals up with the top of the title's letters. */}
        <p className="indent-10 text-[18px] leading-[1.4] md:mt-[9px] md:w-[454px] md:shrink-0 md:indent-[166px] md:text-justify md:text-[26px] md:leading-[31px]">
          {project.intro ?? intro}
        </p>
      </div>

      {project.images ? (
        <div className="grid grid-cols-3 gap-2 pt-10 md:gap-4 md:pt-[80px]">
          {project.images.map((image) => (
            <img
              alt={image.alt}
              className="aspect-square w-full rounded object-cover object-top"
              key={image.src}
              loading="lazy"
              src={image.src}
            />
          ))}
        </div>
      ) : null}

      {project.feature ? (
        <img
          alt={project.feature.alt}
          className="mt-10 aspect-square w-full rounded object-cover md:mx-auto md:mt-[80px] md:w-1/2"
          loading="lazy"
          src={project.feature.src}
        />
      ) : null}

      {project.placeholders ? (
        <div aria-hidden="true" className="grid grid-cols-3 gap-2 pt-10 md:gap-4 md:pt-[80px]">
          {Array.from({ length: project.placeholders }, (_, index) => (
            <div className="aspect-square w-full rounded bg-[#e6e6e6]" key={index} />
          ))}
        </div>
      ) : null}

      {project.showResearch !== false ? (
        <div className="flex flex-col gap-6 pt-16 md:gap-8 md:pt-[110px]">
          <SectionTitle>{project.sectionTitle}</SectionTitle>
          <div className="flex flex-col gap-5 md:max-w-[690px]">
            <Subtitle>Objectives and team</Subtitle>
            <ol className="list-decimal ps-6 md:ps-9">
              {objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            {project.showTeam ? <p>{team}</p> : null}
          </div>
          <div className="flex flex-col gap-5">
            <Subtitle>Methods</Subtitle>
            <div className="grid gap-4 md:grid-cols-2 md:gap-16 md:pt-10">
              {methods.map((column, index) => (
                <ul className="list-disc ps-6 md:ps-[68px] md:pe-8" key={index}>
                  {column.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-6 pb-16 pt-20 md:gap-8 md:pb-[120px] md:pt-[180px]">
        <SectionTitle>Process</SectionTitle>
        {/* Filler text, to be replaced with each project's process. */}
        <p className="md:max-w-[697px]">{processFiller}</p>
      </div>
    </article>
  );
}

// Phone mockup with the Moonrider venue screen, scrollable inside the frame.
function PhoneScreen() {
  return (
    <div className="mx-auto w-[280px] rounded-[48px] bg-[#1a1a1a] p-[10px] shadow-[0_0_0_2px_#3a3a3a] md:w-[345px] md:rounded-[56px] md:p-[12px]">
      <div className="relative overflow-hidden rounded-[38px] bg-[#232323] md:rounded-[44px]">
        <div aria-hidden="true" className="absolute left-1/2 top-[8px] z-10 h-[26px] w-[110px] -translate-x-1/2 rounded-full bg-black" />
        <div
          aria-label="Moonrider venue screen, scroll to explore"
          className="h-[560px] overflow-y-auto overscroll-contain [scrollbar-width:none] md:h-[700px]"
          role="region"
          tabIndex={0}
        >
          <img
            alt="Moonrider venue detail for Can Pizza: accessibility, reviews, directions and busy times"
            className="w-full"
            src="/assets/moonrider/5b59d.png"
          />
        </div>
      </div>
    </div>
  );
}

const navLink = "rounded border px-2 py-0.5 md:px-[11px] md:py-1";

export default function PlayPage() {
  return (
    <div className="min-h-screen bg-white font-['Inter:Regular'] text-[17px] leading-[1.45] text-black md:text-[24px] md:leading-[31px]">
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-col gap-3 border-b border-[#e6e6e6] px-4 py-3 md:flex-row md:items-center md:justify-between md:px-[14px]">
          <a
            aria-label="Eva Caldas, back to home"
            className={`${jaro} text-[44px] leading-[1] text-black md:text-[52px]`}
            href="/"
          >
            EVA&nbsp;&nbsp;CALDAS
          </a>
          <nav aria-label="Primary navigation" className="flex flex-wrap gap-1.5 text-[16px] md:text-[21px]">
            <a className={`${navLink} border-[#e6e6e6]`} href="/">
              Work
            </a>
            <a aria-current="page" className={`${navLink} border-[#121212] bg-[#121212] text-white`} href="/play">
              Play
            </a>
            <a className={`${navLink} border-[#e6e6e6]`} href="/about">
              About
            </a>
            <a className={`${navLink} border-[#e6e6e6]`} href="#contact">
              Contact
            </a>
          </nav>
        </header>

        <main className="flex flex-col px-4 pb-16 md:px-[14px] md:pb-8">
          <div className="relative mt-2.5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded md:mt-0 md:aspect-auto md:h-[634px]">
            <img
              alt=""
              className="absolute inset-0 size-full object-cover"
              src="/assets/play/cutting-mat.jpg"
              style={{ transform: "scale(2.6) rotate(-8deg)", transformOrigin: "40% 75%" }}
            />
            <h1 className={`${jaro} relative text-center text-[52px] leading-[0.9] text-white md:text-[168px]`}>
              AI PLAYGROUND
            </h1>
          </div>

          <div className="mt-8 flex flex-col divide-y divide-[#575757] md:mt-[56px]">
            {projects.map((project) => (
              <ProjectBlock key={project.name} project={project} />
            ))}
          </div>

          <PhoneScreen />
        </main>
      </div>

      {/* The black band spans the full window; the footer content stays in the 1440px column. */}
      <div className="mt-10 bg-[#121212] md:mt-8">
        <footer
          className="mx-auto flex max-w-[1440px] flex-col gap-10 bg-[#121212] px-4 pb-12 pt-4 text-[17px] text-white md:grid md:grid-cols-3 md:pb-16 md:text-[21px]"
          id="contact"
        >
          <p>©2026</p>
          <div className="flex flex-col gap-4 md:col-start-3">
            <div>
              <p>Interested to work with me?</p>
              <a className="underline" href="mailto:ecaldas22@gmail.com">
                ecaldas22@gmail.com
              </a>
            </div>
            <div className="flex flex-col">
              <a className="w-fit underline" href="https://www.behance.net/caldas" rel="noreferrer" target="_blank">
                Behance
              </a>
              <a
                className="w-fit underline"
                href="https://www.linkedin.com/in/eva-caldas-58232515/"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
