import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/home/hero-wood-fired-dining.jpg"
        alt="柴火炙烤的現代美式用餐體驗"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.22),transparent_45%),linear-gradient(180deg,rgba(8,12,17,0.35),rgba(8,12,17,0.92))]" />

      <div className="relative mx-auto flex min-h-[78vh] w-full max-w-7xl items-end px-6 pb-24 pt-36 lg:px-8">
        <div className="max-w-3xl animate-rise-in">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-300">
            現代美式炙烤餐廳
          </p>
          <h1 className="mt-4 font-heading text-5xl leading-tight text-white sm:text-6xl lg:text-7xl">
            柴火炙烤風味，精緻餐桌體驗
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
            以當季食材與職人火候，呈現層次鮮明的現代美式炙烤
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/menu" className="btn-primary">
              查看菜單
            </Link>
            <Link href="/reservations" className="btn-secondary">
              立即訂位
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
