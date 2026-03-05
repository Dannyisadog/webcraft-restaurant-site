import Link from "next/link";

type CTASectionProps = {
  title: string;
  description: string;
};

export function CTASection({ title, description }: CTASectionProps) {
  return (
    <section className="rounded-3xl border border-amber-300/35 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-transparent px-6 py-14 text-center sm:px-12">
      <h2 className="font-heading text-4xl text-white sm:text-5xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-white/75">{description}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link href="/reservations" className="btn-primary">
          立即訂位
        </Link>
        <Link href="/contact" className="btn-secondary">
          聯絡我們
        </Link>
      </div>
    </section>
  );
}
