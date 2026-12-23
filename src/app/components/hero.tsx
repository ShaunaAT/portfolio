import Link from "next/link";


export default function Hero() {
  return (
    <section className="max-w-3xl mx-auto px-6 text-center py-24 bg-background">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-headline">
        Hi, I&apos;m Shauna.
      </h1>
      <p className="mt-4 text-lg text-headline">
        I&apos;m a masters student in applied computing (MScAC) at the University of Toronto, interested in making safe AI, pottery, and various baked goods.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/projects"
          className="px-6 py-3 rounded-full bg-paragraph text-background hover:bg-tertiary hover:text-background hover:-translate-y-0.5"
        >
          View my work
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 rounded-full border border-paragraph text-paragraph hover:bg-paragraph hover:text-background"
        >
          Contact
        </Link>
      </div>
    </section>
  );
}
