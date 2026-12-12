import HeroRing from "@/components/HeroRing";

export default function Home() {
  return (
    <main className="relative h-screen w-full bg-black">
      <HeroRing />
      <h1 className="pointer-events-none absolute inset-x-0 bottom-16 text-center text-3xl font-light tracking-[0.3em] text-zinc-100">
        ANNA HECK
      </h1>
    </main>
  );
}
