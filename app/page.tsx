import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink text-bone grain">
      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90"
        alt="Crown & Clay interior"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45" />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <Link
          href="/services"
          aria-label="Enter Crown & Clay website"
          className="font-serif text-6xl tracking-tight transition-opacity hover:opacity-80 sm:text-8xl md:text-[10rem] lg:text-[12rem]"
        >
          CROWN &amp; CLAY
        </Link>

        <p className="absolute bottom-8 text-sm uppercase tracking-[0.35em] text-sand sm:bottom-10 sm:text-base">
          Naresh Nayak
        </p>
      </div>
    </main>
  );
}
