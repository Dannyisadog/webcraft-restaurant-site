type TestimonialCardProps = {
  name: string;
  role: string;
  quote: string;
};

export function TestimonialCard({ name, role, quote }: TestimonialCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <p className="text-base leading-relaxed text-white/85">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-6">
        <p className="font-heading text-xl text-amber-200">{name}</p>
        <p className="text-xs uppercase tracking-[0.14em] text-white/55">
          {role}
        </p>
      </div>
    </article>
  );
}
