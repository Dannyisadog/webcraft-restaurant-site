import Image from "next/image";

type GalleryGridProps = {
  images: { src: string; alt: string }[];
};

export function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {images.map((image) => (
        <figure
          key={image.src}
          className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl"
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={900}
            height={1100}
            loading="lazy"
            className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </figure>
      ))}
    </div>
  );
}
