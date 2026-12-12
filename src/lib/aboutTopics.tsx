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
    id: "about",
    title: "Beyond the lab",
    body: (
      <>
        <p>
          I started playing chess when I was six or seven. After more than a hundred
          in-person tournaments, I got curious about the other side of the board
          and became a certified tournament director.
        </p>
        <p>
          At the dojang, I taught taekwondo to more than 100 students. I also led our demonstration team and wrote software to map formations and time our routines.
        </p>
        <p>
          I co-founded the Tech Awareness Association and helped develop our programs.
          I proposed and promoted our e-waste drive.
        </p>
      </>
    ),
    photos: [
      { src: "/images/PHOTO-2025-02-01-23-52-49-.png", alt: "Holding a knight trophy at a chess tournament", w: 1024, h: 768 },
      { src: "/images/batch-32e69881.png", alt: "My team at the 2025 Kukkiwon World Taekwondo Hanmadang", w: 1024, h: 768 },
    ],
    links: [
      { href: "/experience/tech-awareness-association", label: "Tech Awareness Association" },
      { href: "/experience/us-taekwondo-instructor", label: "Taekwondo" },
    ],
  },
];
