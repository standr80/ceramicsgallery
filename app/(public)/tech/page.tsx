import Link from "next/link";
import { TechEnquiryForm } from "@/components/tech/TechEnquiryForm";
import { isTechService, type TechService } from "@/lib/tech-services";

export const metadata = {
  title: "Potter's Tech | Websites, Course Booking & Merch for Potters",
  description: "Websites for potters and makers, a course booking engine for your own site, and a merch store that earns you commission.",
  alternates: { canonical: "/tech" },
};

type Offer = { key: TechService; name: string; status: string; pitch: string; features: string[]; cta: string };

const OFFERS: Offer[] = [
  {
    key: "website",
    name: "Websites",
    status: "Available now",
    pitch: "A simple, good-looking website for your pottery, craft or art. We build it, host it and write it so people can find you.",
    features: [
      "A gallery that puts your work first",
      "Text written for search engines, in the words your buyers and students use",
      "An online shop, if you want one",
      "Your courses and workshops",
      "Works well on phones",
      "Hosting included",
    ],
    cta: "Ask for a quote",
  },
  {
    key: "booking",
    name: "Course Booking Engine",
    status: "Register your interest",
    pitch: "Take course bookings and payments on your own website. We're planning it now, and will build it with our first customers.",
    features: [
      "Designed to add to the website you already have, including WordPress",
      "Students book and pay without leaving your site",
      "Add, change and remove courses yourself",
      "Manage dates, places and bookings in one place",
      "Add a course once: it shows on your site and on Ceramics Gallery",
      "Your Ceramics Gallery listing sends students to your own booking page",
    ],
    cta: "Register your interest",
  },
  {
    key: "merch",
    name: "Merch Store",
    status: "Register your interest",
    pitch: "Sell our printed pottery merch, such as aprons, from your own website and earn commission on every sale.",
    features: [
      "A small shop that sits on your existing website",
      "No stock to buy or store",
      "We print, pack and post every order",
      "You earn commission on what you sell",
      "From the team behind MerchyCart",
    ],
    cta: "Register your interest",
  },
];

interface Props { searchParams: Promise<{ service?: string }> }

export default async function TechPage({ searchParams }: Props) {
  const { service } = await searchParams;

  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="pb-10">
          <p className="kicker">Potter&apos;s Tech</p>
          <h1 className="font-display text-6xl sm:text-7xl text-ink leading-none mt-3">
            Tech for <em className="text-terracotta font-normal">makers.</em>
          </h1>
          <p className="text-ink/70 mt-5 max-w-xl text-lg">
            Websites, course bookings and merch for potters, artists and craftspeople. You make the work, we&apos;ll look after the tech.
          </p>
        </div>

        {OFFERS.map((o) => (
          <section key={o.key} aria-labelledby={`offer-${o.key}`} className="border-t border-ink/15 py-12 grid lg:grid-cols-2 gap-8 lg:gap-16">
            <div>
              <p className="text-sm font-medium text-terracotta-dark">{o.status}</p>
              <h2 id={`offer-${o.key}`} className="font-display text-4xl sm:text-5xl text-ink leading-tight mt-1">{o.name}</h2>
              <p className="text-ink/70 mt-4 text-lg leading-relaxed">{o.pitch}</p>
              <Link href={`/tech?service=${o.key}#enquire`} className="btn-primary mt-6 inline-flex">
                {o.cta}<span className="sr-only">: {o.name}</span>
              </Link>
            </div>
            <ul className="flex flex-col divide-y divide-ink/10 text-ink/80">
              {o.features.map((f) => <li key={f} className="py-3 first:pt-0">{f}</li>)}
            </ul>
          </section>
        ))}

        <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-20 border-t border-ink/15 pt-12 grid lg:grid-cols-2 gap-8 lg:gap-16">
          <div>
            <h2 id="enquire-title" className="font-display text-4xl sm:text-5xl text-ink leading-tight">Tell us what you need</h2>
            <p className="text-ink/70 mt-4 text-lg leading-relaxed">
              There&apos;s no obligation. Every studio is different, so we&apos;ll ask a few questions and then give you a price.
            </p>
          </div>
          <TechEnquiryForm service={isTechService(service) ? service : undefined} />
        </section>
      </div>
    </div>
  );
}
