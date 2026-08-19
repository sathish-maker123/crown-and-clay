import Link from "next/link";

export default function Admin() {
  return (
    <main className="shell pb-28 pt-36">
      <div className="border-b border-black/20 pb-10">
        <p className="eyebrow text-clay">Studio</p>
        <h1 className="mt-4 font-serif text-7xl">Crown &amp; Clay</h1>
      </div>
      <div className="mt-16 max-w-2xl">
        <p className="eyebrow text-clay">Owner</p>
        <h2 className="mt-4 font-serif text-5xl">Naresh Nayak</h2>
        <p className="mt-6 leading-8 text-ink/65">New project inquiries are delivered to the studio email through the secure inquiry API.</p>
        <Link href="/contact" className="button-primary mt-10 inline-block">Open contact form</Link>
      </div>
    </main>
  );
}
