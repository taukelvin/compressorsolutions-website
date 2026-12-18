import { ArrowRight, Check, Play } from 'lucide-react';
import { ProjectMediaGallery } from '../components/ProjectMediaGallery';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { getWhatsAppHref } from '../data/siteConfig';

export function ProjectsPage() {
  const { config, setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  const handleProjectEnquiry = (serviceName?: string) => {
    setPreselectedService(serviceName || 'General Quotation / Assessment');
    navigate('/contact', 'enquiry-form');
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#081B33] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#CBD6E4]">
              {config.company.legalName} &middot; {config.company.positioning}
            </p>
            <div className="mt-3 h-0.5 w-14 bg-[#C81E3A]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Projects &amp; Installations
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD6E4]">
              Industrial compressed air installations, servicing, air dryer integration, and rotary screw compressor commissioning delivered by {config.company.legalName}.
            </p>
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="divide-y divide-[#CBD6E4] bg-white">
        {config.projects.map((project, index) => (
          <article
            key={project.id}
            id={project.slug}
            className={`scroll-mt-24 py-14 lg:py-16 ${index % 2 === 1 ? 'bg-[#F4F7FB]' : 'bg-white'}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Project Overview + Scope */}
              <div className="grid grid-cols-1 gap-8 border-b border-[#E2E9F2] pb-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#C81E3A]">
                      Project {project.number}
                    </span>
                    <span className="text-xs text-[#CBD6E4]" aria-hidden="true">
                      /
                    </span>
                    <span className="text-xs font-medium text-[#0D345E]">{project.category}</span>
                  </div>

                  <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#47586E]">
                    {project.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E2E9F2] pt-5">
                    {project.scopePoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#162336]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D345E]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleProjectEnquiry(project.enquiryService)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C81E3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A5162E]"
                    >
                      <span>{project.ctaLabel || 'Enquire About Compressor Installation'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#CBD6E4] bg-white px-4 py-2.5 text-sm font-medium text-[#081B33] transition-colors hover:border-[#25D366] hover:bg-[#F4F7FB]"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>

                {/* Project Video Card */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-lg border border-[#CBD6E4] bg-[#081B33] text-white">
                    <div className="flex items-center justify-between border-b border-[#14375E] px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Play className="h-4 w-4 text-[#F18BA5]" aria-hidden="true" />
                        <span className="text-xs font-semibold tracking-wide text-white">
                          {project.videoTitle || 'Installation Walkthrough Video'}
                        </span>
                      </div>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#9DB2CC]">
                        MP4
                      </span>
                    </div>
                    <div className="flex justify-center bg-[#040F1E]">
                      <video
                        src={project.video.src}
                        poster={project.video.poster}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`${project.title} video`}
                        className="max-h-[420px] w-full object-contain"
                      >
                        Your browser does not support embedded HTML5 video.
                      </video>
                    </div>
                    <div className="border-t border-[#14375E] px-4 py-3">
                      <p className="text-xs leading-relaxed text-[#CBD6E4]">
                        {project.video.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Image Gallery */}
              <div className="mt-10">
                <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-semibold text-[#0D345E]">Project Gallery</p>
                    <h3 className="mt-1 text-xl font-bold text-[#081B33]">
                      Compressor &amp; System Photography
                    </h3>
                  </div>
                  <p className="text-xs text-[#47586E]">
                    Select any photograph to enlarge for closer mechanical inspection.
                  </p>
                </div>

                <ProjectMediaGallery
                  photos={project.photos}
                  projectTitle={project.title}
                  fit={project.galleryFit}
                />
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
