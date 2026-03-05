import { MenuItem } from "@/lib/site-data";
import { MenuItemCard } from "@/components/MenuItemCard";

type MenuSectionProps = {
  title: string;
  items: MenuItem[];
};

export function MenuSection({ title, items }: MenuSectionProps) {
  return (
    <section
      id={title.toLowerCase().replace(/\s+/g, "-")}
      className="space-y-6"
    >
      <h2 className="font-heading text-4xl text-white">{title}</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <MenuItemCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
