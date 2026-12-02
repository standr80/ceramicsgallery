import Link from "next/link";
import { getCurrentPotter } from "@/lib/get-potter";
import { isAdmin } from "@/lib/is-admin";
import { signOut } from "@/app/actions/auth";
import { MobileMenu } from "./MobileMenu";
import { getLaunchState } from "@/lib/prelaunch";

export async function Header() {
  const [potter, admin, { locked }] = await Promise.all([getCurrentPotter(), isAdmin(), getLaunchState()]);

  return (
    <header className="border-b border-ink/10 bg-paper/85 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-display text-2xl font-semibold text-ink hover:text-terracotta transition-colors shrink-0">
          Ceramics <em className="font-normal text-terracotta">Gallery</em>
        </Link>
        <nav className="flex items-center gap-3 md:gap-4 lg:gap-5 text-sm font-medium">
          {!locked && (
            <>
              <Link href="/shop" className="text-ink/70 hover:text-terracotta transition-colors hidden md:block">Shop</Link>
              <Link href="/potters" className="text-ink/70 hover:text-terracotta transition-colors hidden md:block">Potters</Link>
              <Link href="/courses" className="text-ink/70 hover:text-terracotta transition-colors hidden md:block">Courses</Link>
            </>
          )}
          <Link href="/news" className="text-ink/70 hover:text-terracotta transition-colors hidden md:block">News</Link>
          <Link href="/merch" className="text-ink/70 hover:text-terracotta transition-colors hidden md:block">Merch</Link>
          <Link href="/exercises" className="text-ink/70 hover:text-terracotta transition-colors hidden lg:block">Exercises</Link>
          <Link href="/tech" className="text-ink/70 hover:text-terracotta transition-colors hidden lg:block">Tech</Link>
          {potter ? (
            <>
              <Link href="/dashboard/studio" className="text-ink/70 hover:text-terracotta transition-colors hidden md:block">Studio</Link>
              <form action={signOut} className="hidden md:block">
                <button className="btn-ghost text-sm whitespace-nowrap">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost text-sm whitespace-nowrap hidden md:inline-flex">Sign in</Link>
              <Link href="/signup" className="btn-primary text-sm whitespace-nowrap hidden md:inline-flex">Join as a potter</Link>
            </>
          )}
          {admin && (
            <Link href="/admin" className="text-xs text-ink/65 hover:text-terracotta hidden md:block">Admin</Link>
          )}
          <MobileMenu signedIn={!!potter} admin={admin} locked={locked} />
        </nav>
      </div>
    </header>
  );
}
