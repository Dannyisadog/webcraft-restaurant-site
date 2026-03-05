import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "訂位 | Ember & Oak",
  description:
    "在 Ember & Oak 預約座位，享受奧斯汀高級且溫暖的現代美式炙烤用餐體驗",
};

export default function ReservationsPage() {
  return (
    <main className="section-space mx-auto w-full max-w-5xl px-6 lg:px-8">
      <section>
        <p className="eyebrow">線上訂位</p>
        <h1 className="section-title mt-3">立即預約你的座位</h1>
        <p className="mt-6 section-text">
          無論是約會晚餐、商務聚餐，或與朋友共享美食，都能在柴火料理與精緻調酒中留下美好回憶
        </p>
      </section>

      <section className="mt-10">
        <ReservationForm />
      </section>
    </main>
  );
}
