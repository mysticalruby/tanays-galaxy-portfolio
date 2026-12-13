import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { PageShell } from "@/components/PageShell";
import { ButtonLink } from "@/components/ButtonLink";
import { PdfViewer } from "@/components/PdfViewer";
import { resume, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Me",
  description:
    "Get in touch with Tanay Mangal and view his résumé — education, projects, skills, and honors.",
};

export default function ContactPage() {
  const { contact } = site;

  return (
    <PageShell
      title="Contact Me"
      description="Email is the fastest way to reach me. I usually answer within a day or two."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div>
          <Card>
            <svg viewBox="0 0 400 148" className="mb-6 w-full" aria-hidden="true">
              <defs><radialGradient id="earth-halo"><stop stopColor="#428db8"/><stop offset="1" stopColor="#101d37"/></radialGradient></defs>
              <rect width="400" height="148" rx="12" fill="#070f21" />
              {Array.from({length:52},(_,i)=><circle key={i} cx={i*83%400} cy={i*i*13%143} r={i%5===0?1.25:.6} fill="#b1d8ff"/>)}
              <circle cx="94" cy="169" r="111" fill="url(#earth-halo)" stroke="#78cbff"/>
              <path d="M29 87Q95 118 166 85M8 111Q88 157 188 112M94 58Q55 87 54 148M94 58Q134 92 135 148" fill="none" stroke="#78cbff" opacity=".45"/>
              <path d="M161 79Q243 -4 331 52" stroke="#ffd583" fill="none" strokeDasharray="4 5"/>
              <circle cx="161" cy="79" r="5" fill="#ffd583"/>
              <g transform="translate(331 52) rotate(24)" stroke="#c4e5ff" fill="#1c477c">
                <path d="M-39 -10H-14V10H-39ZM14 -10H39V10H14ZM-26 -10V10M26 -10V10M-14 0H14"/>
                <rect x="-9" y="-13" width="18" height="26" fill="#ffd583"/>
                <path d="M-12 17Q0 3 12 17ZM0 17V25"/>
              </g>
            </svg>
            <p className="text-text-muted">
              I’m interested in research and internship opportunities in aerospace,
              robotics and computational modeling. If you have a question about a
              project or would like to discuss an opportunity, please email me.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink
                href={`mailto:${contact.email}`}
                variant="primary"
                external
              >
                Email: {contact.emailLabel}
              </ButtonLink>
              <ButtonLink
                href={contact.linkedin}
                variant="secondary"
                external
              >
                {contact.linkedinLabel}
              </ButtonLink>
              <ButtonLink
                href={contact.github}
                variant="secondary"
                external
              >
                {contact.githubLabel}
              </ButtonLink>
            </div>
          </Card>
        </div>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="resume" style={{ scrollMarginTop: "6rem" }} className="font-display text-xl font-semibold text-text-primary">
              Résumé
            </h2>
            <ButtonLink
              href={resume.pdfPath}
              variant="primary"
              external
              download="tanay-mangal-resume.pdf"
            >
              Download PDF
            </ButtonLink>
          </div>
          <Card className="p-0 overflow-hidden">
            <PdfViewer
              src={resume.pdfPath}
              title="Résumé PDF preview"
              minHeight="32rem"
            />
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
