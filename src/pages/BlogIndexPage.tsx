import { ArrowRight, BookOpen, Calendar, Mail, Phone } from 'lucide-react';
import { IndustrialImage } from '../components/IndustrialImage';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { BLOG_COMPANY_CONTACT, BLOG_POSTS } from '../data/blogPosts';

export function BlogIndexPage() {
  const { setPreselectedService } = useSiteConfig();
  const { navigate } = useRouter();

  return (
    <div>
      {/* Banner */}
      <section className="border-b border-[#D6E5F3] bg-[#F4F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0877C9]">
              {BLOG_COMPANY_CONTACT.company} &middot; Technical Blog
            </p>
            <div className="mt-3 h-1 w-14 bg-[#0877C9]" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#17343B] sm:text-5xl">
              Industrial Compressed Air Guides &amp; Technical Articles
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3D5760]">
              Practical maintenance guidance and compressed air engineering insights for
              manufacturers, workshops and industrial facilities in Bulawayo and throughout
              Zimbabwe.
            </p>
          </div>
        </div>
      </section>

      {/* Articles List */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {[...BLOG_POSTS]
              .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
              .map((post) => (
              <article
                key={post.route}
                className="overflow-hidden rounded-lg border border-[#B9D2EA] border-t-2 border-t-[#35BDB0] bg-white lg:grid lg:grid-cols-12"
              >
                <a
                  href={post.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(post.route);
                  }}
                  className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9] lg:col-span-5"
                  aria-label={`Read article: ${post.title}`}
                >
                  <IndustrialImage
                    src={post.heroImage}
                    alt={post.heroImageAlt}
                    aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                    className="h-full"
                  />
                </a>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0877C9]">
                      <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{post.category}</span>
                      <span aria-hidden="true" className="text-[#B9D2EA]">
                        &middot;
                      </span>
                      <span className="text-[#3D5760]">{BLOG_COMPANY_CONTACT.location}</span>
                    </div>

                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#17343B] sm:text-3xl">
                      <a
                        href={post.route}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(post.route);
                        }}
                        className="transition-colors hover:text-[#0877C9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                      >
                        {post.title}
                      </a>
                    </h2>

                    <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#3D5760]">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#0877C9]" aria-hidden="true" />
                      <time dateTime={post.publishedDate}>Published {post.publishedLabel}</time>
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#3D5760] sm:text-base">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {post.keyTopics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-sm border border-[#D6E5F3] bg-[#F4F9FF] px-2.5 py-1 text-xs font-medium text-[#17343B]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#D6E5F3] pt-5">
                    <a
                      href={post.route}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(post.route);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Service Callout */}
          <div className="mt-14 rounded-lg border border-[#B9D2EA] border-l-4 border-l-[#0877C9] bg-[#E8F3FC] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-xl font-bold text-[#0877C9]">
                  Need Industrial Compressor Servicing or Technical Support?
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3D5760]">
                  {BLOG_COMPANY_CONTACT.company} &mdash; {BLOG_COMPANY_CONTACT.descriptor},{' '}
                  {BLOG_COMPANY_CONTACT.location}. Email:{' '}
                  <a
                    href={BLOG_COMPANY_CONTACT.emailHref}
                    className="font-semibold text-[#0877C9] hover:underline"
                  >
                    {BLOG_COMPANY_CONTACT.email}
                  </a>
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#0877C9]">
                  {BLOG_COMPANY_CONTACT.tagline}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BLOG_COMPANY_CONTACT.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-[#075A96] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05487A] active:bg-[#043A62]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{BLOG_COMPANY_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={BLOG_COMPANY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12813A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BLOG_COMPANY_CONTACT.emailHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B9D2EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:border-[#0877C9] hover:text-[#0877C9]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0877C9]" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setPreselectedService('Preventative maintenance');
                    navigate('/contact', 'enquiry-form');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#35BDB0] px-5 py-2.5 text-sm font-semibold text-[#17343B] transition-colors hover:bg-[#2AA79B] active:bg-[#228E84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0877C9]"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
