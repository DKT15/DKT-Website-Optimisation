import { Link } from "react-router-dom";
import AnimatedShapes from "../components/AnimatedShapes";
import SectionHeader from "../components/SectionHeader";
import { testimonials } from "../data/testimonials";
import Button from "../components/Button";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Gauge,
  MousePointerClick,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  MapPinned,
  Award,
} from "lucide-react";

export default function HomePage() {
  // This is to be later mapped below for the services section.
  const services = [
    {
      icon: Search,
      title: "Website Audits & Insights",
      text: "A clear review of what may be limiting your website’s usability, search and AI visibility, performance, accessibility and trust.",
    },
    {
      icon: MousePointerClick,
      title: "UX & Conversion Optimisation",
      text: "Clearer journeys, stronger calls-to-action and fewer barriers to getting in touch.",
    },
    {
      icon: Gauge,
      title: "SEO & Performance Improvements",
      text: "Practical improvements to visibility, speed and how well your website supports users.",
    },
    {
      icon: ShieldCheck,
      title: "Accessibility Improvements",
      text: "Improvements that make your website easier to use for a wider range of visitors.",
    },
    {
      icon: Sparkles,
      title: "AI Search Visibility",
      text: "Improvements that help your website appear more clearly in AI-powered search tools and modern search experiences.",
    },
    {
      icon: MapPinned,
      title: "Google Business Profile Optimisation",
      text: "Improvements to your Google Business Profile to help customers find your business, understand your services and get in touch more easily.",
    },
  ];

  // First two sectinos have animated shapes.
  return (
    <main>
      <section className="relative min-h-[calc(100vh-77px)] overflow-hidden bg-[#eef4f0] px-5 py-20 md:px-8 md:py-24">
        <AnimatedShapes />
        <div className="relative mx-auto max-w-7xl">
          <div className="animate-fade-up max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#00bf63]">
              Website management & optimisation
              <span className="h-px w-12 bg-[#00bf63]/50" />
            </p>
            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.05em] text-slate-950 sm:text-6xl md:text-8xl">
              Helping your website work {""}
              <span className="text-[#00bf63]">better.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              I help micro, small and medium-sized businesses manage and improve
              their websites, making them easier to find, navigate and use. From
              ongoing website support to targeted improvements, I help visitors
              understand your business and get in touch.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm font-medium text-slate-600">
              <Award
                size={22}
                className="shrink-0 text-[#00bf63]"
                aria-hidden="true"
              />
              <p>
                Over 8 years of digital experience, including leading an
                award-winning website redevelopment project.
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button
                to="/contact"
                className="w-full rounded-2xl px-6 py-4 sm:w-auto"
              >
                Request a Website Review <ArrowRight size={18} />
              </Button>
              <Button
                href="/assets/website-optimisation-for-small-businesses.pdf"
                rel="noopener noreferrer"
                target="_blank"
                variant="secondary"
                className="w-full rounded-2xl px-6 py-4 sm:w-auto"
              >
                <FileText size={18} /> View One-Pager
              </Button>
            </div>
            <div className="mt-12 grid grid-cols-[auto_auto] justify-center gap-x-5 gap-y-4 text-xs font-medium text-slate-600 sm:flex sm:justify-start sm:text-sm">
              {[
                "UX & Usability",
                "SEO & Visibility",
                "Performance",
                "Accessibility",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#00bf63]" /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="featuredwork"
        className="scroll-mt-24 relative overflow-hidden bg-[#f7faf7] px-5 py-24 md:px-8"
      >
        <AnimatedShapes density="low" />

        <div className="relative mx-auto max-w-7xl border-t border-slate-200 pt-16">
          <SectionHeader eyebrow="Featured Work" title="Moedabarber Studios" />

          <div className="max-w-3xl">
            <p className="text-lg leading-8 text-slate-700">
              Optimised Moedabarber Studios website, improving the customer
              booking journey, mobile experience, search visibility and overall
              website presentation to make it easier for customers to navigate
              and book appointments.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "Website Optimisation",
                "User Experience",
                "Booking Journey",
                "Mobile Optimisation",
                "SEO",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#00bf63]/10 px-3 py-1 text-xs font-semibold text-[#007c42]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/featuredwork/moedabarber-studios"
                className="inline-flex items-center gap-2 rounded-full bg-[#00bf63] px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-[#00ab59]"
              >
                View Case Study <ArrowRight size={16} />
              </Link>

              <Link
                to="/featuredwork"
                className="inline-flex items-center gap-2 rounded-full border border-[#00bf63]/30 bg-white/70 px-5 py-3 text-sm font-bold text-[#008a49] transition hover:border-[#00bf63] hover:text-[#00bf63]"
              >
                View More Projects <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 bg-[#eef4f0] px-5 py-24 md:px-8"
      >
        <div className="mx-auto max-w-7xl border-t border-slate-200 pt-16">
          <SectionHeader
            eyebrow="Services"
            title="How I can help"
            text="Practical website improvements focused on usability, visibility, performance and trust."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-[1.75rem] border border-slate-200 bg-white/80 p-7 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00bf63]/10 text-[#00bf63]">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-black text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600">
                    {service.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="scroll-mt-24 bg-[#f7faf7] px-5 py-24 md:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Process" title="How I work" />
          <div className="grid gap-6 md:grid-cols-4">
            {[
              [
                "Audit",
                "	I review your website and identify opportunities for improvement.",
              ],
              [
                "Plan",
                "We agree on priorities based on your business needs and goals.",
              ],
              [
                "Optimise",
                "	I implement the agreed improvements across your site.",
              ],
              [
                "Review",
                "	I review the changes with you and discuss any ongoing support.",
              ],
            ].map(([title, text], index) => (
              <div
                key={title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-lg shadow-slate-900/5"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#00bf63] font-black text-slate-950">
                  {index + 1}
                </div>
                <h3 className="text-xl font-black text-slate-950">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        className="scroll-mt-24 bg-[#eef4f0] px-5 py-24 md:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Testimonial"
            title="Client & Professional Feedback"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-900/5"
              >
                <p className="text-5xl font-black leading-none text-[#00bf63]">
                  “
                </p>

                <p className="mt-6 flex-1 text-lg leading-8 text-slate-700">
                  {testimonial.quote}
                </p>

                <div className="mt-8">
                  <p className="font-bold text-slate-950">
                    {testimonial.company}
                  </p>

                  <p className="text-sm text-slate-500">
                    {testimonial.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 bg-[#f7faf7] px-5 py-24 md:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader eyebrow="About" title="A little about me" />
          <div className="text-lg leading-8 text-slate-700">
            <p>
              I am Danté Kellman-Thompson, a Website Management and Optimisation
              Specialist with over eight years of experience in digital
              communications, working across the public sector, higher education
              and independent businesses.
              <br />
              <br />
              My experience includes managing national websites, leading an
              award-winning website redevelopment and working directly with
              small businesses to improve their online presence.
            </p>
            <p className="mt-5">
              Alongside website management, I have experience in digital
              content, SEO, social media, analytics and digital project
              delivery.
              <br />
              <br />I work directly with businesses to understand their
              priorities and provide straightforward, practical support tailored
              to their needs.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#eef4f0] px-5 py-24 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] border border-[#00bf63]/20 bg-white/70 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.03em] text-slate-950">
              Ready to improve your website?
            </h2>
            <p className="mt-3 text-slate-600">
              Send a few details and I will get back to you as soon as possible.
            </p>
          </div>
          <Button to="/contact">
            Go to contact form <Send size={18} />
          </Button>
        </div>
      </section>
    </main>
  );
}
