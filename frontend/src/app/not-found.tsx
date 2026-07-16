import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="vignette relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-950/75" />
        <div className="relative mx-auto max-w-xl px-5 text-center">
          <p className="font-display text-[7rem] font-semibold leading-none text-gold-gradient sm:text-[10rem]">404</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
            You've wandered off the path.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-white/75">
            The page you're looking for has drifted into the forest. Let's guide you back to somewhere serene.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/" className="rounded-full bg-gold-500 px-8 py-4 text-sm font-medium text-forest-900 transition hover:bg-gold-400">
              Back to Home
            </Link>
            <Link href="/rooms" className="rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/15">
              Explore Rooms
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
