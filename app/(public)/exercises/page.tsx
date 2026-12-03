import { YouTubeVideo } from "@/components/media/YouTubeVideo";

export const metadata = {
  title: "Exercises for Potters | Ceramics Gallery",
  description: "Hand, wrist and back exercises to keep potters throwing comfortably.",
  alternates: { canonical: "/exercises" },
};

// Add videos here. `id` is the YouTube video id (the part after youtu.be/).
const VIDEOS = [
  {
    id: "GSAT_7CIOSo",
    title: "Hand exercises for potters: strength and pain relief",
    channel: "Happy Pot Mama",
    channelUrl: "https://www.youtube.com/@HappyPotMama",
  },
  {
    id: "CJdAoDpi3D8",
    title: "Pottery and wrist strengthening",
    channel: "Ceramics by Addie",
    channelUrl: "https://www.youtube.com/@ceramicsbyaddie6770",
  },
  {
    id: "AkaBnbWT0C4",
    title: "Neck exercises for potters",
    channel: "Happy Pot Mama",
    channelUrl: "https://www.youtube.com/@HappyPotMama",
  },
];

export default function ExercisesPage() {
  return (
    <div className="py-14 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-ink/15 pb-8 mb-10">
          <p className="kicker">Exercises</p>
          <h1 className="font-display text-6xl sm:text-7xl text-ink leading-none mt-3">
            Look after <em className="text-terracotta font-normal">your hands.</em>
          </h1>
          <p className="text-ink/65 mt-5 max-w-xl text-lg">
            Hours at the wheel are hard on hands, wrists and backs. These exercises help keep you making.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 gap-8">
          {VIDEOS.map((v) => (
            <li key={v.id} className="flex flex-col gap-3">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-ink/5">
                <YouTubeVideo id={v.id} title={v.title} />
              </div>
              <div>
                <h2 className="font-display text-2xl text-ink leading-tight">{v.title}</h2>
                <p className="text-sm text-ink/65 mt-1">
                  By <a href={v.channelUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{v.channel}</a>
                  {" · "}
                  <a href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Watch on YouTube ↗</a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
