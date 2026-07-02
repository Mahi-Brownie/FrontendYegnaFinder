import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-3 text-center">
        <h1 className="text-navy text-2xl font-semibold md:text-3xl">
          {siteConfig.name}
        </h1>
        <p className="font-inter text-secondary text-sm md:text-base">
          Frontend foundation ready. Auth flows coming in Sprint 1.
        </p>
      </div>
    </main>
  );
}
