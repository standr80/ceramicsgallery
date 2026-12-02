import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getLaunchState } from "@/lib/prelaunch";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const { preview } = await getLaunchState();
  return (
    <div className="flex flex-col min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:text-paper focus:px-5 focus:py-2.5 focus:text-sm">
        Skip to content
      </a>
      {preview && (
        <div className="bg-amber-100 text-amber-950 text-sm text-center px-4 py-2">
          Pre-launch preview. The public sees the coming-soon page, and online sales are off.{" "}
          <a href="/?preview=off" className="underline underline-offset-2">Leave preview</a>
        </div>
      )}
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
      <Footer />
    </div>
  );
}
