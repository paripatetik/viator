import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { playfair, garamond } from "@/lib/fonts";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import BelievePanel from "./BelievePanel";
import { IntroReveal, TeamReveal } from "./AboutAnimations";

export const metadata = pageMetadata({
  title: "Про нас",
  description:
    "Команда Viator, наші засади та підхід до філософського, наукового й культурного контенту.",
  path: "/about",
  image: "/imgs/banner-about.png",
});

const beliefs = [
  "Нас об'єднало захоплення філософією. Можливість поглянути на звичні речі під іншим кутом, відкрити для себе нові питання чи годинами обговорювати якусь ідею свого часу спонукала нас обрати філософську освіту.",

  "За роки навчання в університеті ми багато чого навчилися, але нам часто бракувало тієї атмосфери допитливості, яка привела нас до філософії. Здавалося б, освіта мала б передусім плекати цей інтерес, проте найцікавіше відбувалося поза парами.",

  "Нам хотілося б відтворити дещо з досвіду філософії за часів Сократа, коли вона була частиною життя міста, практикувалася в розмовах між людьми, а приводом до навчання могло стати звичайне запитання.",

  "Ми пишемо передусім про те, у чому самим цікаво розібратися, і хочемо заразити цим інтересом інших. Прагнемо, щоб довкола Viator сформувалася спільнота, в якій можна було б разом читати, обговорювати ідеї та вчитися одне в одного.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Про нас"
        subtitle="Ми і наші пупси"
        imgSrc="/imgs/about_banner-2.webp"
        backgroundPosition="center top"
        alt="Про нас — Viator"
        overlayClassName="bg-black/25"
        contentClassName="relative max-w-xl mx-auto h-full flex flex-col justify-between px-6 pt-6 pb-10"
      />

      <main className={`${garamond.className} container max-w-4xl mx-auto px-6 lg:px-10 py-12 lg:py-16 space-y-16`}>
        <section className="mx-auto space-y-10">
          <IntroReveal className="relative px-4 py-8 md:px-8">
            <div className="pointer-events-none absolute inset-x-6 top-0 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#416472]/30" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#416472]/45" />
              <span className="h-px flex-1 bg-[#416472]/30" />
            </div>
            <div className="pointer-events-none absolute inset-x-6 bottom-0 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#416472]/30" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#416472]/45" />
              <span className="h-px flex-1 bg-[#416472]/30" />
            </div>
            <div
              className={`text-[20px] lg:text-[23px] leading-[1.72] space-y-5 text-justify text-[#1E2A32] [&>p:first-child:first-letter]:float-left [&>p:first-child:first-letter]:mr-3 [&>p:first-child:first-letter]:mt-2 [&>p:first-child:first-letter]:font-serif [&>p:first-child:first-letter]:text-[3.6em] [&>p:first-child:first-letter]:font-bold [&>p:first-child:first-letter]:leading-[0.78]`}
            >
              <p>
                Viator — це онлайн-простір про філософію, науку й культуру, де ми
                створюємо контент для тих, хто заражений допитливістю (чи бодай
                хоче підхопити таку болячку).
              </p>

              <p>
                За ним стоїть невеличка команда ентузіастів, яка поділяє інтерес
                до мислення.
              </p>
            </div>
          </IntroReveal>

          <BelievePanel items={beliefs} />
        </section>

        <section className="container mx-auto space-y-8" style={{ overflowX: "clip" }}>
          <SectionHeading>Ядро нашої команди</SectionHeading>

          <div className="space-y-8">
            <TeamMember
              from="left"
              name="Владислав Рашко"
              subtitle="Співзасновник · Джедай Феноменології"
              photoSrc="/imgs/vlad.jpg"
            >
              Магістр філософії. Фанат Едмунда Гуссерля, джедай феноменології.
              Крім неї, пише про етику, естетику, свідомість. Серед іншого,
              створює дизайни зображень та відео для Viator. Наразі служить у
              ЗСУ.
            </TeamMember>

            <TeamMember
              from="right"
              name="Максим Саган"
              subtitle="Співзасновник · Оптимістичний Скептик"
              photoSrc="/imgs/max.png"
            >
              Магістр філософії. Перший загорівся ідеєю Viator. Автор дописів на
              теми проблем пізнання, науки, релігії та історії думки. Розробник
              та дизайнер сайту.
            </TeamMember>
          </div>
        </section>
      </main>
    </>
  );
}

function TeamMember({ name, subtitle, children, photoSrc, photoAlt, from = "left" }) {
  return (
    <TeamReveal
      from={from}
      className="group relative flex flex-col md:flex-row items-start gap-5 md:gap-8 overflow-hidden rounded-lg border border-[#D6C9AD]/70 bg-[#FBF7EC]/90 p-6 shadow-[0_14px_34px_rgba(30,42,50,0.07)] lg:p-8"
    >
      <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 border border-[#C9BFA7]/80 ring-[5px] ring-[#FFFDF7]/85 rounded-full bg-[#E9DFCA] flex-shrink-0 self-center md:self-start overflow-hidden shadow-[0_8px_18px_rgba(30,42,50,0.075)]">
        {photoSrc && (
          <Image
            src={photoSrc}
            alt={photoAlt || name}
            width={200}
            height={200}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        )}
      </div>

      <div className={`relative z-10 text-[18px] lg:text-[20px] leading-relaxed md:border-l md:border-[#D6C9AD]/70 md:pl-7`}>
        <h3 className={`${playfair.className} text-2xl md:text-3xl font-extrabold mb-1`}>
          {name}
        </h3>
        {subtitle && <p className="text-base md:text-lg text-[#5F6A70] mb-3">{subtitle}</p>}
        <p className="text-justify text-[#1E2A32]/95">{children}</p>
      </div>
    </TeamReveal>
  );
}
