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
