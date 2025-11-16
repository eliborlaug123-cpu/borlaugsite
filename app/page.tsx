import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left mb-8">
          <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
            RenditionFlow
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            renditionflow.com
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Business Personal Property Renditions and Appeals for Rural County Assessors
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            RenditionFlow helps elected tax assessors and their deputy staff manage business personal property renditions and appeals with less manual re-typing, fewer missed deadlines, and a cleaner audit trail. Works alongside your existing CAMA system—no replacement required.
          </p>
        </div>

        <div className="flex flex-col gap-8 w-full my-12">
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
              Reduce Manual Data Entry
            </h2>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Reduce repetitive re-typing of business personal property information. RenditionFlow captures and organizes rendition data efficiently, reducing transcription errors and saving valuable time for your small staff.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
              Never Miss a Deadline
            </h2>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Automated reminders and workflow tracking ensure rendition and appeal deadlines are met consistently. Stay on top of critical dates without manual calendar management.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
              Complete Audit Trail
            </h2>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Every action, submission, and communication is documented automatically with timestamps and user information. Maintain clear records for compliance and transparency without additional administrative work.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
              Works with Your Existing System
            </h2>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              RenditionFlow integrates with your current CAMA system. No need to replace what's already working—we complement your existing infrastructure and add specialized workflow tools for renditions and appeals.
            </p>
          </section>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row w-full">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="mailto:demo@renditionflow.com?subject=RenditionFlow Demo Request"
          >
            Book a Demo
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="#contact"
          >
            Talk to Us
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="#download"
          >
            Download Summary
          </a>
        </div>

        <div className="flex flex-col gap-6 w-full mt-16">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 text-center sm:text-left">
            Frequently Asked Questions
          </h2>
          
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-black dark:text-zinc-50">
                What is RenditionFlow?
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                RenditionFlow is a specialized software solution designed for rural county tax assessor offices to manage business personal property renditions and appeals. The system is built for small teams—typically an elected assessor and 1-3 deputy staff members—in counties with populations under 75,000.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-black dark:text-zinc-50">
                Do we need to replace our CAMA system?
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                No. RenditionFlow is designed to work alongside your existing CAMA system. We integrate with what you already have, so you can continue using your current infrastructure while adding our specialized rendition and appeal workflow capabilities.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-black dark:text-zinc-50">
                How does RenditionFlow help with deadlines?
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                RenditionFlow tracks all rendition and appeal deadlines automatically and sends reminders to your team. You'll have a clear dashboard view of upcoming deadlines and can ensure all critical dates are met on time.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-black dark:text-zinc-50">
                What size counties is RenditionFlow designed for?
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                RenditionFlow is built specifically for rural counties with populations under 75,000. The system is optimized for small assessor offices with an elected assessor and 1-3 deputy staff members, focusing on the unique workflow needs of smaller jurisdictions.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-black dark:text-zinc-50">
                How does the audit trail work?
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Every action taken in RenditionFlow—from rendition submission to review to appeal processing—is automatically logged with timestamps and user information. This creates a complete, searchable record that supports compliance requirements and transparency standards.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

