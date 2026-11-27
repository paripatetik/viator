import Image from "next/image";
import { garamond, playfair } from "@/lib/fonts";
import SECTIONS from "@/components/mission page/missionSections";
import MissionHero from "@/components/mission page/MissionHero";
import MissionSection from "@/components/mission page/MissionSection";
import { pageMetadata } from "@/lib/seo";

const LOTTIES = {
  traveler: "/animations/traveller_anim 1.json",
  crisis: "/animations/crisis_anim.json",
  workshop: "/animations/workshop_anim.json",
  return: "/animations/return_anim.json",
};

export const metadata = pageMetadata({
  title: "Місія",
  description:
    "Місія Viator: мандрівник, криза мислення, майстерня мислення і повернення до себе.",
  path: "/mission",
  image: "/imgs/banner_mission.png",
});

export default function MissionPage() {
  const mainSections = SECTIONS.slice(0, -1);
  const lastSection = SECTIONS[SECTIONS.length - 1];

  return (
    <main className="min-h-screen">
      <section id="mission-hero" className="relative">
        <MissionHero />
      </section>

      <div className="w-full">
        {mainSections.map((s, i) => (
          <MissionSection
            key={s.id || i}
            id={s.id}
            title={s.title}
            paras={s.paras}
            lottieSrc={LOTTIES[s.id] || "/animations/traveller_anim 1.json"}
            flip={i % 2 === 1}
          />
        ))}
      </div>

      {lastSection && (
        <section
          id={lastSection.id}
          className="px-6 py-12 lg:px-10 lg:py-20"
        >
          <div className={`${garamond.className} mx-auto max-w-[52ch] text-left text-[20px] lg:text-[22px]`}>
            <h2 className={`${playfair.className} viator-mission-heading mb-7 text-3xl font-bold leading-tight text-viator-ink lg:text-4xl`}>
              {lastSection.title}
            </h2>

            <div
              className="space-y-5 leading-[1.65] text-[#1E2A32]"
            >
              {lastSection.paras.map((p, i) => (
                <p key={i} className={i === lastSection.paras.length - 1 ? "pt-3 lg:pt-4" : undefined}>{p}</p>
              ))}
            </div>

            <div className="mt-10 mx-auto max-w-xl">
              <div
                className="w-full mx-auto relative"
                style={{
                  height: "clamp(320px, 34vh, 420px)",
                  aspectRatio: "4 / 3",
                }}
              >
                <Image
                  src="/imgs/return anim.svg"
                  alt="Illustration"
                  fill
                  className="object-contain"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
