import Link from "next/link";
import { Vessel } from "@/components/brand/Vessel";
import { LaunchSignup } from "./LaunchSignup";

const POINTS = [
  { title: "Your own gallery page", body: "Your pots, your story and your studio, on a page with your name on it." },
  { title: "Sell online, simply", body: "Buyers pay by card and the money goes straight to you. We take a small commission only when something sells." },
  { title: "Fill your classes", body: "List courses and workshops, and take requests and bookings from one dashboard." },
];

export function ComingSoon() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1.3fr_1fr] gap-14 items-center">
          <div>
            <p className="kicker">Opening soon · Handmade in Britain</p>
            <h1 className="font-display text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[5.5rem] font-semibold text-ink mt-5 tracking-tight">
              A new home for <em className="text-terracotta font-normal">British potters.</em>
            </h1>
            <p className="text-ink/70 mt-6 max-w-xl text-lg leading-relaxed">
              Ceramics Gallery is a place to sell your pots and fill your classes, direct to people who love handmade work.
              We&apos;re welcoming our founding potters now, ahead of opening to buyers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary py-3.5 px-6 text-base">Join as a founding potter</Link>
              <Link href="/login" className="btn-ghost py-3.5 px-6 text-base">Potter sign in</Link>
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="w-64 h-80 rounded-t-[999px] rounded-b-3xl bg-celadon-light flex items-end justify-center pb-10">
              <Vessel variant={1} fill="#5f7a5c" className="w-28" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-8">
          {POINTS.map((p) => (
            <div key={p.title}>
              <h2 className="font-display text-3xl text-ink">{p.title}</h2>
              <p className="text-ink/70 mt-2 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
          <LaunchSignup />
        </div>
      </section>
    </div>
  );
}
