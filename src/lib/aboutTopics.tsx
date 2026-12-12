/** The "about me" chapters shown on the home page. */
export type Photo = { src: string; alt: string; w: number; h: number };
export type Topic = {
  id: string;
  title: string;
  body: React.ReactNode;
  photos: Photo[];
  links?: { href: string; label: string }[];
};

export const topics: Topic[] = [
  {
    id: "research",
    title: "Research",
    body: (
      <>
        <p>
          At WPI, I work with Professor Ram-Mohan on a physics problem with a known answer.
          That gives me a way to test my code. How closely can I reproduce the first six
          energy levels of a quantum harmonic oscillator?
        </p>
        <p>
          I compared linear and cubic Hermite elements, then looked at how many
          elements each method needed to reach a similar level of accuracy.
        </p>
      </>
    ),
    photos: [{ src: "/images/IMG_1422.png", alt: "Handwritten integral work on paper", w: 1024, h: 868 }],
    links: [
      { href: "/experience/fem-quantum-harmonic-oscillator", label: "FEM research" },
    ],
  },
  {
    id: "modeling",
    title: "Math modeling",
    body: (
      <>
        <p>
          How should a search team cover a building when a hallway suddenly becomes
          impassable? For HiMCM 2025, my team modeled how smoke and blocked routes
          change the time it takes to search a building.
        </p>
        <p>
          I also helped start the Mass Academy Math Tournament for middle and high
          school students.
        </p>
      </>
    ),
    photos: [{ src: "/images/about/mtfc_team.jpg", alt: "My Modeling the Future Challenge team at Mass Academy", w: 1400, h: 1050 }],
    links: [
      { href: "/experience/hiemcm-evacuation-sweep", label: "HiMCM 2025" },
      { href: "/experience/mams-math-tournament", label: "Math tournament" },
    ],
  },
  {
    id: "building",
    title: "Building things",
    body: (
      <>
        <p>
          I built a wrist brace that uses two motion sensors to measure wrist angle.
          I checked the readings against physical measurements and added vibration
          and visual alerts.
        </p>
        <p>
          Two team projects took me in different directions. STATERA is a prototype
          pair of glasses for studying balance, and ARTICULATE turns speech into
          text and can read it aloud.
        </p>
      </>
    ),
    photos: [{ src: "/images/IMG_3202.png", alt: "Presenting the Ventrilo-Wrist poster at the WPI fair", w: 1024, h: 951 }],
    links: [
      { href: "/experience/flo-wrist", label: "Wrist brace" },
      { href: "/experience/gvs-balance-glasses", label: "STATERA" },
      { href: "/experience/articulate", label: "ARTICULATE" },
    ],
  },
  {
    id: "robotics",
    title: "Robotics",
    body: (
      <>
        <p>
          I started on FRC Team 467 at Shrewsbury High School doing CAD and
          machining, and now I am on FRC Team 190, working on CAD and
          prototyping and on the Impact Award and social media side of the
          team.
        </p>
      </>
    ),
    photos: [
      { src: "/images/IMG_3199.png", alt: "Team 190 celebrating at a competition", w: 644, h: 528 },
      { src: "/images/IMG_1316.png", alt: "Wiring plan for a robot drivetrain", w: 1024, h: 1014 },
    ],
    links: [{ href: "/experience/frc-team-190", label: "Team 190" }],
  },
  {
    id: "community",
    title: "Community",
    body: (
      <>
        <p>
          I co-founded the Tech Awareness Association, a student nonprofit that
          teaches digital literacy, repairs devices and cuts down on e-waste. We
          have repaired more than 120 devices across five towns, and I lead our
          programs and education. Most of my other volunteer hours are from the
          Community Harvest farm.
        </p>
      </>
    ),
    photos: [{ src: "/images/about/Volunteering.jpg", alt: "Picking peppers at the Community Harvest farm", w: 900, h: 1200 }],
    links: [{ href: "/experience/tech-awareness-association", label: "Tech Awareness Association" }],
  },
  {
    id: "chess",
    title: "Chess",
    body: (
      <>
        <p>
          I started playing chess when I was 6 or 7 and ended up playing in more
          than 100 in-person tournaments. During COVID I moved from playing to
          running events, and I became a certified tournament director.
        </p>
      </>
    ),
    photos: [{ src: "/images/PHOTO-2025-02-01-23-52-49-.png", alt: "Holding a knight trophy at a chess tournament", w: 1024, h: 768 }],
  },
  {
    id: "taekwondo",
    title: "Taekwondo",
    body: (
      <>
        <p>
          I am a second-degree black belt and taught taekwondo part time for
          several years. My demonstration team took second in the Elite
          category at the 2025 Kukkiwon World Taekwondo Hanmadang in Anaheim.
        </p>
      </>
    ),
    photos: [{ src: "/images/batch-32e69881.png", alt: "My team at the 2025 Kukkiwon World Taekwondo Hanmadang", w: 1024, h: 768 }],
    links: [{ href: "/experience/us-taekwondo-instructor", label: "Taekwondo" }],
  },
];

