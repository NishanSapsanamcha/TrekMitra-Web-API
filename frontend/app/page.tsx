import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";

const features = [
  { title: "Browse and search", text: "Find treks by name and explore what Nepal's trails offer." },
  { title: "Smart filters", text: "Narrow by region, difficulty, duration and season." },
  { title: "Detailed itineraries", text: "See each day of a trek with its altitude." },
  { title: "Route maps", text: "View the trail on a map before you go." },
  { title: "Permits and costs", text: "Check which permits you need and what to budget." },
  { title: "Places to stay", text: "Find lodges and teahouses along your route." },
  { title: "Favourites", text: "Save the treks you want to come back to." },
  { title: "Reviews", text: "Read other trekkers' experiences and add your own." },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-outline bg-background">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />
          <div className="flex items-center gap-2">
            <Link href="/login" className="btn-outline min-h-11 px-4 text-sm sm:px-6">
              Log in
            </Link>
            <Link href="/register" className="btn-primary min-h-11 px-4 text-sm sm:px-6">
              Sign up
            </Link>
          </div>
        </nav>
      </header>
      <main className="flex-1">
        <section className="relative isolate flex min-h-[32rem] items-center justify-center px-4 py-16 text-center sm:min-h-[38rem]">
          <Image
            src="/images/hero.jpg"
            alt="The turquoise Gokyo Lake below snow peaks in the Everest region"
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/35 to-background/10" />
          <div className="w-full max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight drop-shadow sm:text-6xl">
              Find your next <span className="text-primary">trek</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg drop-shadow">
              Routes, itineraries, permits, costs and places to stay across Nepal, together in one
              place.
            </p>
            <Link href="/register" className="btn-primary mt-8">
              Get started
            </Link>
          </div>
        </section>
        <section className="mx-auto w-full max-w-6xl px-4 py-16">
          <h2 className="mb-6 text-2xl font-bold">What is coming to TrekMitra</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <li key={feature.title} className="rounded-2xl border border-outline bg-surface p-5">
                <h3 className="font-bold text-primary">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="border-t border-outline px-4 py-6 text-center text-sm text-muted">
        TrekMitra, your trekking companion
        <p className="mt-1 text-xs">
          Photo:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Gokyo_Lake,_Arakamtse,_Cholatse,_Nepal,_Himalayas.jpg"
            className="underline"
          >
            Gokyo Lake by Vyacheslav Argenberg
          </a>
          ,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" className="underline">
            CC BY 4.0
          </a>
          , resized and cropped
        </p>
      </footer>
    </>
  );
}
