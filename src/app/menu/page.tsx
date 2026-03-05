import type { Metadata } from "next";
import { MenuExperience } from "@/components/MenuExperience";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "菜單 | Ember & Oak",
  description:
    "探索 Ember & Oak 菜單：開胃前菜、主餐、木火直烤精選、甜點、調酒與精選葡萄酒",
};

export default function MenuPage() {
  return (
    <main className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
      <section>
        <p className="eyebrow">菜單總覽</p>
        <h1 className="section-title mt-3">當季料理，火吻風味</h1>
        <p className="mt-6 max-w-3xl section-text">
          依分類瀏覽，探索以在地食材、柴火技法與現代平衡風味打造的每一道料理
        </p>
      </section>

      <section className="mt-10 space-y-12">
        <MenuExperience />
      </section>

      <section className="mt-20">
        <CTASection
          title="看到喜歡的餐點了嗎？"
          description="現在就預約座位，讓服務團隊為你安排佐餐搭配與主廚建議"
        />
      </section>
    </main>
  );
}
