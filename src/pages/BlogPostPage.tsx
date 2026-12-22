import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Mail,
  Phone,
} from 'lucide-react';
import { IndustrialImage } from '../components/IndustrialImage';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import {
  BLOG_COMPANY_CONTACT,
  BLOG_POSTS,
  type ParagraphContent,
  getBlogPostByRoute,
} from '../data/blogPosts';

function renderParagraphContent(
  content: ParagraphContent,
  navigate: ReturnType<typeof useRouter>['navigate'],
) {
  if (typeof content === 'string') {
    return content;
  }
  return content.map((part, i) => {
    if (typeof part === 'string') {
      return <span key={i}>{part}</span>;
    }
    return (
      <a
        key={i}
        href={part.href}
        onClick={(e) => {
          e.preventDefault();
          navigate(part.route, part.hash);
        }}
        className="font-semibold text-[#0877C9] underline decoration-[#0877C9]/45 underline-offset-2 transition-colors hover:text-[#075A96] hover:decoration-[#075A96]"
      >
        {part.text}
      </a>
    );
  });
}

export function BlogPostPage() {
  const { currentRoute, navigate } = useRouter();
  const { setPreselectedService } = useSiteConfig();

  const post = getBlogPostByRoute(currentRoute);

  if (!post) {
    return (
      <section className="bg-[#F4F9FF] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-[#17343B]">Article Not Found</h1>
          <p className="mt-3 text-base text-[#3D5760]">
            The requested article could not be found. Browse our technical guides to continue
            reading.
          </p>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </button>
        </div>
      </section>
    );
  }

  const relatedPosts = [...BLOG_POSTS]
    .filter((p) => p.route !== post.route)
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .slice(0, 4);

  const tocItems = [
    ...post.sections.map((section) => ({
      id: section.id,
      label: section.heading,
    })),
    ...(post.conclusionParagraphs && post.conclusionParagraphs.length > 0
      ? [{ id: 'conclusion', label: 'Conclusion' }]
      : []),
  ];

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-white">
      {/* Article Hero Header */}
      <header className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#3D5760]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="transition-colors hover:text-[#0877C9]"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#0877C9]" />
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/blog');
                  }}
                  className="transition-colors hover:text-[#0877C9]"
                >
                  Blog
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#0877C9]" />
              </li>
              <li aria-current="page" className="font-semibold text-[#17343B]">
                {post.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <p className="text-xs font-semibold text-[#0877C9]">
            {BLOG_COMPANY_CONTACT.company} &middot; {post.category}
          </p>
          <div className="mt-3 h-1 w-14 bg-[#0877C9]" aria-hidden="true" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17343B] sm:text-4xl lg:text-5xl lg:leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-[#3D5760]">
            <Calendar className="h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
            <time dateTime={post.publishedDate}>Published {post.publishedLabel}</time>
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3D5760] sm:text-lg">
            {post.metaDescription}
          </p>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Article Body */}
          <div className="lg:col-span-8">
            {/* Featured Image */}
            <figure className="overflow-hidden rounded-lg border border-[#B9D2EA]">
              <IndustrialImage
                src={post.heroImage}
                alt={post.heroImageAlt}
                aspectClass="aspect-[16/10]"
                priority
              />
              <figcaption className="border-t border-[#D6E5F3] bg-[#F4F9FF] px-4 py-3 text-xs leading-relaxed text-[#3D5760]">
                {post.heroCaption}
              </figcaption>
            </figure>

            {/* Introduction */}
            <section
              aria-labelledby={post.showIntroHeading === false ? undefined : 'introduction-heading'}
              className="mt-10"
            >
              {post.showIntroHeading !== false && (
                <h2
                  id="introduction-heading"
                  className="text-2xl font-bold tracking-tight text-[#0877C9]"
                >
                  Introduction
                </h2>
              )}
              <div
                className={`${
                  post.showIntroHeading === false ? '' : 'mt-4'
                } space-y-4 text-base leading-relaxed text-[#17343B]`}
              >
                {post.introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{renderParagraphContent(paragraph, navigate)}</p>
                ))}
              </div>
            </section>

            {/* Body Sections */}
            <div className="mt-10 space-y-10 divide-y divide-[#D6E5F3]">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-24 pt-10 first:pt-0"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="text-2xl font-bold tracking-tight text-[#0877C9]"
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-[#17343B]">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{renderParagraphContent(paragraph, navigate)}</p>
                      ))}
                    </div>
                  )}

                  {section.subSections && (
                    <div className="mt-6 space-y-6">
                      {section.subSections.map((sub) => (
                        <div key={sub.heading}>
                          <h3 className="text-lg font-bold tracking-tight text-[#17343B]">
                            {sub.heading}
                          </h3>
                          <div className="mt-2.5 space-y-3 text-base leading-relaxed text-[#17343B]">
                            {sub.paragraphs.map((paragraph, pIdx) => (
                              <p key={pIdx}>{renderParagraphContent(paragraph, navigate)}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.listHeading && (
                    <h3 className="mt-6 text-lg font-semibold text-[#17343B]">
                      {section.listHeading}
                    </h3>
                  )}

                  {section.bullets && (
                    <ul className="mt-3 space-y-2.5 rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#35BDB0] bg-[#F4F9FF] p-5 sm:p-6">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#17343B] sm:text-base"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#0877C9]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.orderedItems && (
                    <ol className="mt-3 space-y-2.5 rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#0877C9] bg-[#F4F9FF] p-5 sm:p-6">
                      {section.orderedItems.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#17343B] sm:text-base"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#0877C9] font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-white">
                            {idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {section.serviceLinks && (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {section.serviceLinks.map((service) => (
                        <a
                          key={service.label}
                          href={service.href}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(service.route, service.hash);
                          }}
                          className="group flex flex-col justify-between rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#35BDB0] bg-[#F4F9FF] p-4 transition-colors hover:border-[#0877C9] hover:bg-[#E8F3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                        >
                          <span className="flex items-start justify-between gap-2 text-sm font-semibold text-[#0877C9] group-hover:text-[#075A96]">
                            <span>{service.label}</span>
                            <ArrowRight
                              className="mt-0.5 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="mt-1.5 text-xs leading-relaxed text-[#3D5760]">
                            {service.description}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}

                  {section.closingParagraphs && (
                    <div className="mt-5 space-y-4 text-base leading-relaxed text-[#17343B]">
                      {section.closingParagraphs.map((paragraph, idx) => (
                        <p key={idx}>{renderParagraphContent(paragraph, navigate)}</p>
                      ))}
                    </div>
                  )}
                </section>
              ))}

              {/* Conclusion */}
              {post.conclusionParagraphs && post.conclusionParagraphs.length > 0 && (
                <section
                  id="conclusion"
                  aria-labelledby="conclusion-heading"
                  className="scroll-mt-24 pt-10"
                >
                  <h2
                    id="conclusion-heading"
                    className="text-2xl font-bold tracking-tight text-[#0877C9]"
                  >
                    Conclusion
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[#17343B]">
                    {post.conclusionParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{renderParagraphContent(paragraph, navigate)}</p>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Standardized Customer Enquiry CTA Box */}
            <section
              aria-labelledby="article-cta-heading"
              className="mt-12 rounded-lg border border-[#B9D2EA] border-t-4 border-t-[#0877C9] bg-[#E8F3FC] p-6 sm:p-8"
            >
              <h2
                id="article-cta-heading"
                className="text-xl font-bold tracking-tight text-[#0877C9] sm:text-2xl"
              >
                {post.ctaHeading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#17343B]">{post.ctaCopy}</p>

              <div className="mt-5 rounded-md border border-[#B9D2EA] bg-white p-4 sm:p-5">
                <p className="text-base font-bold text-[#17343B]">
                  {BLOG_COMPANY_CONTACT.company}
                </p>
                <p className="text-sm text-[#3D5760]">{BLOG_COMPANY_CONTACT.descriptor}</p>
                <p className="text-sm text-[#3D5760]">{BLOG_COMPANY_CONTACT.location}</p>

                <dl className="mt-4 space-y-2 border-t border-[#D6E5F3] pt-4 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                    <dt className="font-semibold text-[#17343B]">Telephone / WhatsApp:</dt>
                    <dd>
                      <a
                        href={BLOG_COMPANY_CONTACT.phoneHref}
                        className="whitespace-nowrap font-semibold text-[#0877C9] hover:text-[#075A96] hover:underline"
                      >
                        {BLOG_COMPANY_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                    <dt className="font-semibold text-[#17343B]">Email:</dt>
                    <dd>
                      <a
                        href={BLOG_COMPANY_CONTACT.emailHref}
                        className="break-all font-semibold text-[#0877C9] hover:text-[#075A96] hover:underline"
                      >
                        {BLOG_COMPANY_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-sm font-bold text-[#0877C9]">
                  {BLOG_COMPANY_CONTACT.tagline}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BLOG_COMPANY_CONTACT.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {BLOG_COMPANY_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={BLOG_COMPANY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#169C46] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12813A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BLOG_COMPANY_CONTACT.emailHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#0877C9] hover:text-[#0877C9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setPreselectedService(post.enquiryService);
                    navigate('/contact', 'enquiry-form');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#35BDB0] px-5 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#2AA79B] active:bg-[#228E84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Back link */}
            <div className="mt-8">
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/blog');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0877C9] transition-colors hover:text-[#075A96]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all technical articles</span>
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              {/* Table of Contents */}
              <nav
                aria-label="In this article"
                className="rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#0877C9] bg-[#F4F9FF] p-5"
              >
                <h2 className="text-sm font-bold text-[#0877C9]">In This Article</h2>
                <ul className="mt-3 space-y-2">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleJump(item.id)}
                        className="text-left text-sm leading-snug text-[#3D5760] transition-colors hover:text-[#0877C9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Related Service Links */}
              <div className="rounded-lg border border-[#B9D2EA] bg-white p-5">
                <h2 className="text-sm font-bold text-[#0877C9]">Related Services</h2>
                <ul className="mt-3 space-y-3">
                  {post.relatedServices.map((service) => (
                    <li key={service.label}>
                      <a
                        href={service.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(service.route, service.hash);
                        }}
                        className="group block text-sm font-semibold leading-snug text-[#17343B] transition-colors hover:text-[#0877C9]"
                      >
                        <span className="inline-flex items-center gap-1 group-hover:underline">
                          <span>{service.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#0877C9]" aria-hidden="true" />
                        </span>
                        <span className="mt-0.5 block text-xs font-normal text-[#3D5760]">
                          {service.description}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Service Enquiries */}
              <div className="rounded-lg border border-[#B9D2EA] bg-[#F4F9FF] p-5">
                <h2 className="text-sm font-bold text-[#0877C9]">Direct Service Enquiries</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3D5760]">
                  {BLOG_COMPANY_CONTACT.location} &middot; {BLOG_COMPANY_CONTACT.tagline}
                </p>
                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href={BLOG_COMPANY_CONTACT.phoneHref}
                    className="flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#B9D2EA] bg-white px-4 py-2 font-semibold text-[#17343B] transition-colors hover:border-[#0877C9] hover:text-[#0877C9]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                    <span>{BLOG_COMPANY_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={BLOG_COMPANY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#169C46] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#12813A]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={BLOG_COMPANY_CONTACT.emailHref}
                    className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-4 py-2 font-semibold text-[#17343B] transition-colors hover:border-[#0877C9] hover:text-[#0877C9]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              {/* Related Articles */}
              {relatedPosts.length > 0 && (
                <div className="rounded-lg border border-[#B9D2EA] bg-white p-5">
                  <h2 className="text-sm font-bold text-[#0877C9]">More Technical Guides</h2>
                  <ul className="mt-3 space-y-3">
                    {relatedPosts.map((related) => (
                      <li key={related.route}>
                        <a
                          href={related.route}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(related.route);
                          }}
                          className="group block text-sm font-medium leading-snug text-[#17343B] transition-colors hover:text-[#0877C9]"
                        >
                          <span className="block text-xs font-semibold text-[#0877C9]">
                            {related.category}
                          </span>
                          <span className="mt-0.5 block group-hover:underline">
                            {related.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/blog');
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 border-t border-[#D6E5F3] pt-3 text-xs font-semibold text-[#0877C9] transition-colors hover:text-[#075A96]"
                  >
                    <span>View all {BLOG_POSTS.length} articles</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
