import { images, type ImageKey } from "@/data/images";

export function StoneImage({
  imageKey,
  priority = false,
}: {
  imageKey: ImageKey;
  priority?: boolean;
}) {
  const image = images[imageKey];
  return image.src ? (
    <img
      src={image.src}
      alt={image.alt}
      width={1536}
      height={1024}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className="aspect-[4/3] w-full object-cover"
    />
  ) : (
    <div className="flex aspect-[4/3] items-center justify-center bg-stone p-6 text-center text-sm text-muted-foreground">
      Real Buff product photos awaiting upload
    </div>
  );
}
