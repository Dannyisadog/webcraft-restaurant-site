import { MenuItem } from "@/lib/site-data";

type MenuItemCardProps = {
  item: MenuItem;
};

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.06]">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-heading text-2xl text-white">{item.name}</h3>
        <p className="font-heading text-xl text-amber-300">{item.price}</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-white/75">
        {item.description}
      </p>
      {item.tags?.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-xs uppercase tracking-wider text-amber-200"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
