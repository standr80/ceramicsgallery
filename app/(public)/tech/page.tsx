export const metadata = {
  title: "Potter's Tech | Websites, Course Booking & Merch for Potters | Ceramics Gallery",
  description: "Websites, a course booking engine and merch stores, built for potters and other artists.",
  alternates: { canonical: "/tech" },
};

const SERVICES = [
  {
    name: "Websites",
    blurb: "We build websites for potters and other artists.",
  },
  {
    name: "Course Booking Engine",
    soon: true,
    blurb:
      "A course booking tool that sits on your own website. Add, update and remove your own courses, and advertise and sell them from your own pages.",
  },
  {
    name: "Merch Store",
    blurb:
      "Sell merch from your own pottery or art website: Ceramics Gallery branded, or your own brand.",
  },
];

export default function TechPage() {
  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-ink/15 pb-8 mb-10">
          <p className="kicker">Potter&apos;s Tech</p>
          <h1 className="font-display text-6xl sm:text-7xl text-ink leading-none mt-3">
            Tech for <em className="text-terracotta font-normal">makers.</em>
          </h1>
          <p className="text-ink/65 mt-5 max-w-xl text-lg">
            The tools behind Ceramics Gallery, available for your own studio.
          </p>
        </div>

        <ul className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <li key={s.name} className="rounded-2xl border border-ink/15 p-7 flex flex-col gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-display text-3xl text-ink leading-tight">{s.name}</h2>
                {s.soon && (
                  <span className="text-xs font-medium uppercase tracking-wide rounded-full bg-ink/5 text-ink/70 px-2.5 py-1">
                    Coming soon
                  </span>
                )}
              </div>
              <p className="text-ink/70 leading-relaxed">{s.blurb}</p>
            </li>
          ))}
        </ul>

        <p className="text-ink/65 mt-12">More details soon.</p>
      </div>
    </div>
  );
}
