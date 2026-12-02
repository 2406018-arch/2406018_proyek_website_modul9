// Strip teks berjalan ala Magic UI (Marquee)
import { cn } from "@/lib/utils";

export function Marquee({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={cn(
          "flex w-max items-center gap-10 whitespace-nowrap py-3 text-lg font-semibold tracking-wide",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            {item}
            <span aria-hidden className="opacity-60">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
