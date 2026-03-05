import type { Metadata } from "next";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMedal,
  faLeaf,
  faFireBurner,
} from "@fortawesome/free-solid-svg-icons";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "關於我們 | Ember & Oak",
  description:
    "探索 Ember & Oak 的品牌故事，了解我們如何以柴火工藝與當季食材，打造奧斯汀現代美式炙烤體驗",
};

export default function AboutPage() {
  return (
    <main className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">我們的故事</p>
          <h1 className="section-title mt-3">奧斯汀核心地帶的柴火廚房</h1>
          <p className="mt-6 section-text">
            Ember & Oak
            源自一群主廚與餐旅夥伴的共同願景：打造一間既精緻又溫暖的餐廳
            我們受到德州中部柴火烹調文化啟發，結合現代美式技法，將橡木炭火、明火烤台與當季採購作為廚房核心
          </p>
        </div>
        <Image
          src="/images/about/about-story.jpg"
          alt="Ember and Oak 溫暖燈光與用餐氛圍"
          width={900}
          height={1100}
          className="h-full w-full rounded-3xl object-cover"
        />
      </section>

      <section className="mt-20 grid gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:grid-cols-2">
        <Image
          src="/images/about/about-chef.jpg"
          alt="行政主廚正在完成餐點"
          width={900}
          height={1000}
          className="h-full w-full rounded-2xl object-cover"
        />
        <div>
          <p className="eyebrow">主廚介紹</p>
          <h2 className="mt-3 font-heading text-4xl text-white">
            行政主廚 Elena Marquez
          </h2>
          <p className="mt-5 section-text">
            Elena
            曾歷練於芝加哥與舊金山多家米其林推薦餐廳，擅長以精準技術詮釋柴火料理
            她的菜單著重在地農場與牧場合作，讓火焰、煙燻與時間堆疊出更有層次的風味
          </p>
        </div>
      </section>

      <section className="mt-20 grid gap-6 md:grid-cols-3">
        <article className="feature-card">
          <FontAwesomeIcon icon={faLeaf} className="text-amber-300" />
          <h3 className="mt-4 font-heading text-2xl text-white">
            產地到餐桌理念
          </h3>
          <p className="mt-3 text-white/75">
            我們與周邊農場和漁產供應者合作，確保每季菜單都新鮮、當令且來源透明
          </p>
        </article>
        <article className="feature-card">
          <FontAwesomeIcon icon={faFireBurner} className="text-amber-300" />
          <h3 className="mt-4 font-heading text-2xl text-white">
            柴火炙烤工藝
          </h3>
          <p className="mt-3 text-white/75">
            橡木火候是我們風格核心，讓肉品、蔬菜與調酒都展現更深度的香氣與個性
          </p>
        </article>
        <article className="feature-card">
          <FontAwesomeIcon icon={faMedal} className="text-amber-300" />
          <h3 className="mt-4 font-heading text-2xl text-white">獎項與肯定</h3>
          <p className="mt-3 text-white/75">
            曾入選奧斯汀年度新興餐廳，並獲多家區域美食媒體專題報導
          </p>
        </article>
      </section>

      <section className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Image
          src="/images/about/interior-01.jpg"
          alt="黃昏時分的主用餐區"
          width={800}
          height={1000}
          className="h-80 w-full rounded-2xl object-cover"
        />
        <Image
          src="/images/about/interior-02.jpg"
          alt="吧台座位與調酒工作區"
          width={800}
          height={1000}
          className="h-80 w-full rounded-2xl object-cover"
        />
        <Image
          src="/images/about/interior-03.jpg"
          alt="包廂休憩區室內景觀"
          width={800}
          height={1000}
          className="h-80 w-full rounded-2xl object-cover"
        />
      </section>

      <section className="mt-20">
        <CTASection
          title="今晚，來一場火光中的晚餐"
          description="立即訂位，親身感受 Ember & Oak 的溫度、細節與風味層次"
        />
      </section>
    </main>
  );
}
