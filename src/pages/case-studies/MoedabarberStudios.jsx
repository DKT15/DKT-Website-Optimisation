import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "../../data/testimonials";

const base = "/projects/moedabarber/";
const shell = "mx-auto max-w-6xl px-5 sm:px-8";
const heading = "text-3xl font-black tracking-tight text-slate-950 sm:text-4xl";
const label =
  "mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#007540]";
const copy =
  "mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8";

function shot(file, alt, caption, width, height) {
  return (
    <figure className="min-w-0">
      <a
        href={base + file + ".webp"}
        target="_blank"
        rel="noreferrer"
        className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
      >
        <img
          src={base + file + ".webp"}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="w-full rounded-2xl border border-slate-200 shadow-sm"
        />
        <span className="sr-only">Open full screenshot in a new tab</span>
      </a>
      <figcaption className="mt-3 text-sm leading-6 text-slate-600">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function MoedabarberStudios() {
  const client = testimonials.find(
    (item) => item.company === "Moedabarber Studios",
  );
  return (
    <main className="bg-[#f7faf7] text-slate-950">
      <article>
        <header className="bg-[#eef4f0] pb-14 pt-8 md:pb-20">
          <div className={shell}>
            <Link
              to="/featuredwork"
              className="inline-flex items-center gap-2 py-2 text-sm font-bold text-slate-700 hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to projects
            </Link>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
              <div>
                <p className={label}>Moedabarber Studios | Battersea</p>
                <h1 className="text-4xl font-black leading-[1.04] tracking-[-0.045em] sm:text-6xl">
                  Moedabarber Studios
                </h1>
                <p className={copy}>
                  When reviewing the existing booking journey, I noticed that
                  customers were being asked to select their preferred barber
                  twice. I investigated how the services were configured and
                  identified an opportunity to remove this unnecessary steps.
                  Following the changes, the business owner received feedback
                  from customers who found the booking process much easier to
                  use.
                </p>
              </div>
              <div className="relative pb-[10%]">
                <img
                  src={base + "home.webp"}
                  width="1500"
                  height="843"
                  alt="Updated desktop homepage with a gallery of four cuts and a Book Appointment button"
                  className="w-[91%] rounded-2xl shadow-xl"
                />
                <img
                  src={base + "phone.webp"}
                  width="660"
                  height="1133"
                  alt="Mobile homepage with the same gallery in two columns"
                  className="absolute bottom-0 right-0 w-[25%] rounded-[12%/7%] border-4 border-white shadow-xl"
                />
              </div>
            </div>
          </div>
        </header>
        <section
          className={
            shell +
            " grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.1fr] lg:py-24"
          }
        >
          <div>
            <p className={label}>The booking journey</p>
            <h2 className={heading}> Simplifying the booking journey</h2>
            <p className={copy}>
              A customer choosing a men’s haircut and shave could already see
              the price and appointment length for each barber. After they
              picked one, Square asked them to choose a team member again.
            </p>
            <p className={copy}>
              I matched each priced service option to the right barber and
              removed the second team selection screen. Customers could choose
              their barber once and go straight to finding a suitable time.
            </p>
          </div>
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 sm:gap-6">
            {shot(
              "services",
              "Square service list with prices and durations",
              "Choose a service.",
              660,
              1147,
            )}
            {shot(
              "choices",
              "Four barbers with individual prices and appointment lengths",
              "Compare barbers, prices and times.",
              660,
              1147,
            )}
          </div>
        </section>
        <section className="bg-white py-16 md:py-20">
          <div className={shell}>
            <p className={label}>The homepage</p>
            <h2 className={heading}>Improving the homepage</h2>
            <p className={copy}>
              The original homepage opened with a large logo and repeated
              welcome messages. Visitors had to scroll past the booking policies
              to see the studio’s work. I moved four examples to the top and
              added a line that tells visitors where the studio is based.
            </p>
            <div className="mt-9 grid gap-8 md:grid-cols-2">
              {shot(
                "before",
                "Old desktop homepage with a banner, two booking buttons and introductory text",
                "Before · The introduction took up most of the first screen.",
                1500,
                750,
              )}
              {shot(
                "home",
                "Four examples of the studio’s work above the words Precision barbering in Battersea, London",
                "After · Customers can see the work and location together.",
                1500,
                843,
              )}
            </div>
          </div>
        </section>
        <section
          className={
            shell + " grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24"
          }
        >
          <div className="lg:order-last">
            <p className={label}>On mobile</p>
            <h2 className={heading}>Improving the mobile experience</h2>
            <p className={copy}>
              On a phone, the cancellation terms alone filled most of a screen.
              I moved the full terms to the Policies page and kept the 50%
              deposit visible in a short booking guide.
            </p>
            <p className={copy}>
              The guide walks customers through choosing a service, picking a
              barber and time, and confirming the appointment. The monthly
              booking date sits just below it.
            </p>
          </div>
          <div className="mx-auto grid max-w-lg grid-cols-2 gap-4 sm:gap-6">
            {shot(
              "old-policy",
              "Long deposit and cancellation terms on the old mobile homepage",
              "Before · Full terms on the homepage.",
              660,
              997,
            )}
            {shot(
              "steps",
              "Mobile booking guide showing three steps and a 50% deposit",
              "After · Three steps with the deposit explained.",
              660,
              1176,
            )}
          </div>
        </section>
        <section className="bg-[#eef4f0] py-16 md:py-20">
          <div className={shell}>
            <p className={label}>Building trust</p>
            <h2 className={heading}>Introducing the team</h2>
            <p className={copy}>
              A name and a price tell you little about someone’s style. I added
              profiles for the four barbers so new customers could put a face to
              each name and read about their approach before choosing.
            </p>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {shot(
                "team",
                "Photos and profiles of Moe and Nagi",
                "Moe’s profile highlights hot towel shaves. Nagi’s introduces his fade work.",
                1500,
                1347,
              )}
              {shot(
                "guide",
                "Booking instructions above a map, opening hours and directions",
                "The homepage also brings directions and opening hours together for the visit.",
                1500,
                1066,
              )}
            </div>
            <details className="mt-8 border-t border-slate-300 pt-5">
              <summary className="cursor-pointer font-bold text-[#007540]">
                More project screenshots
              </summary>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {shot(
                  "gallery",
                  "Original single-image gallery above the footer",
                  "Original gallery at the foot of the homepage.",
                  1500,
                  770,
                )}
                {shot(
                  "team2",
                  "Profiles for Bangus and Dori Fade",
                  "The rest of the team.",
                  1500,
                  1152,
                )}
                {shot(
                  "policy",
                  "Separate booking and cancellation page",
                  "Deposit and rescheduling guidance.",
                  1500,
                  1115,
                )}
                {shot(
                  "contact",
                  "Contact form with name, email, phone number and message fields",
                  "Contact page for enquiries.",
                  1500,
                  1132,
                )}
                {shot(
                  "service",
                  "Desktop services and appointment summary",
                  "Desktop service selection.",
                  1500,
                  1073,
                )}
                {shot(
                  "barber",
                  "Desktop booking options for each barber",
                  "Desktop barber selection.",
                  1344,
                  1254,
                )}
              </div>
            </details>
          </div>
        </section>
        <footer className={shell + " py-16 md:py-24"}>
          {/* Project outcome */}
          <section className="mb-14 max-w-4xl border-b border-slate-200 pb-14">
            <h2 className={label}>Outcome</h2>

            <p className={copy}>
              The updated website made it easier for customers to explore the
              services available, get to know the team and book appointments
              without having to select their preferred barber twice.
            </p>

            <p className={copy}>
              Following the changes, the business owner reported that customers
              had found the new booking process much easier to use.
            </p>
          </section>
          {client && (
            <figure className="max-w-4xl">
              <p className={label}>Client feedback</p>
              <blockquote className="border-l-4 border-[#00bf63] pl-6 text-xl leading-relaxed tracking-tight sm:text-2xl sm:leading-relaxed">
                “{client.quote}”
              </blockquote>
              <figcaption className="mt-5 pl-7 font-bold">
                {client.company}
              </figcaption>
            </figure>
          )}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Let&apos;s discuss your website.
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#00bf63] px-6 py-4 font-bold hover:bg-[#18d875]"
            >
              Request a website review{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </footer>
      </article>
    </main>
  );
}
