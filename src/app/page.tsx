import Image from "next/image";
import { Hero } from "@/components/Hero";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTASection } from "@/components/CTASection";
import {
  featuredDishes,
  galleryImages,
  signatureCocktails,
  testimonials,
} from "@/lib/site-data";

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow">歡迎來到 Ember & Oak</p>
            <h2 className="section-title mt-3">高級質感氛圍，真誠溫暖待客</h2>
            <p className="mt-6 section-text">
              Ember & Oak 坐落於奧斯汀市中心，將精緻服務與充滿靈魂的柴火廚藝融合
              我們以當季、職人技藝與共享時刻為核心，為情侶、年輕專業人士與美食愛好者打造難忘夜晚
            </p>
          </div>
          <Image
            src="/images/home/intro-dining-room.jpg"
            alt="Ember and Oak 優雅現代的用餐空間"
            width={1000}
            height={1200}
            className="h-full w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="section-space border-y border-white/10 bg-black/15">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow">主廚推薦餐點</p>
            <h2 className="mt-3 font-heading text-5xl text-white">
              火候之下的焦點風味
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredDishes.map((dish) => (
              <article
                key={dish.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <Image
                  src={dish.image}
                  alt={dish.name}
                  width={900}
                  height={1100}
                  className="h-72 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-heading text-2xl text-white">
                    {dish.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {dish.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mb-10">
          <p className="eyebrow">招牌調酒</p>
          <h2 className="mt-3 font-heading text-5xl text-white">
            吧台手作的細膩平衡
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {signatureCocktails.map((cocktail) => (
            <article
              key={cocktail.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-amber-300/45"
            >
              <Image
                src={cocktail.image}
                alt={cocktail.name}
                width={900}
                height={1100}
                className="h-64 w-full rounded-xl object-cover"
              />
              <h3 className="mt-5 font-heading text-2xl text-white">
                {cocktail.name}
              </h3>
              <p className="mt-2 text-sm text-white/75">{cocktail.notes}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space border-y border-white/10 bg-black/20">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow">顧客評價</p>
            <h2 className="mt-3 font-heading text-5xl text-white">
              賓客怎麼說
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.name}
                name={testimonial.name}
                role={testimonial.role}
                quote={testimonial.quote}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
        <CTASection
          title="規劃你的下一個火光晚餐時刻"
          description="熱門晚餐時段座位很快額滿，立即訂位，完整體驗 Ember & Oak 的柴火料理與服務"
        />
      </section>

      <section className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mb-10">
          <p className="eyebrow">Instagram 風格畫面</p>
          <h2 className="mt-3 font-heading text-5xl text-white">
            @emberandoak.atx
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {galleryImages.slice(0, 6).map((image, index) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={700}
              height={700}
              loading="lazy"
              className={`h-36 w-full rounded-xl object-cover sm:h-44 ${
                index % 3 === 1 ? "sm:translate-y-3" : ""
              }`}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
