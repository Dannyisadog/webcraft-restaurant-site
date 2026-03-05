import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { galleryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "畫廊 | Ember & Oak",
  description:
    "瀏覽 Ember & Oak 畫廊，欣賞料理攝影、主廚工作瞬間、空間氛圍與餐廳活動紀實",
};

export default function GalleryPage() {
  return (
    <main className="section-space mx-auto w-full max-w-7xl px-6 lg:px-8">
      <section>
        <p className="eyebrow">畫廊</p>
        <h1 className="section-title mt-3">用影像感受 Ember & Oak</h1>
        <p className="mt-6 max-w-3xl section-text">
          從廚房火光到當季上桌，每一張照片都記錄了我們的氛圍與職人細節
        </p>
      </section>

      <section className="mt-10">
        <GalleryGrid images={galleryImages} />
      </section>
    </main>
  );
}
