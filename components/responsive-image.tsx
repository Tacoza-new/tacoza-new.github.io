// Picks the right file size for the screen, as AVIF where the browser supports it. Files come from scripts/make-images.mjs.
type Props = {
  name: string; // for example "app/order" or "outlets/bakery"
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
} & { [key: `data-${string}`]: string | boolean };

export default function ResponsiveImage({ name, alt, sizes, priority, className, ...data }: Props) {
  const isApp = name.startsWith("app/");
  const widths = isApp ? [480, 800, 1000, 1200, 1440, 1920] : [480, 800, 1000, 1200];
  const srcSet = (type: string) => widths.map((w) => `/images/${name}-${w}.${type} ${w}w`).join(", ");
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${name}-800.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={1200}
        height={isApp ? 750 : 600}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
        {...data}
      />
    </picture>
  );
}
