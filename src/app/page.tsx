import Image from "next/image";
import { site } from "@/content/site";

// Placeholder until the Home page from Figma (36:217) is built in Fase 2.
export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-1 items-end overflow-hidden">
      <Image
        src="/images/banners/home.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="relative w-full space-y-4 bg-gradient-to-t from-navy via-navy/70 to-transparent px-6 pt-40 pb-16 desktop:px-30">
        <p className="font-accent text-sm tracking-widest text-yellow uppercase">Website in progress</p>
        <h1 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">{site.tagline}</h1>
        <p className="max-w-xl text-white/80">{site.description}</p>
      </div>
    </main>
  );
}
