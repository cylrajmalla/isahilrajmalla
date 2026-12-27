type BrandMarkProps = {
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
};

export function BrandMark({
  size = 40,
  className = "",
  alt = "",
  priority = false,
}: BrandMarkProps) {
  const src = size >= 180 ? "/portrait.png" : "/portrait-256.png";

  return (
    // Static local portrait; a plain img avoids Workers image-optimizer coupling.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={`rounded-full object-cover ${className}`.trim()}
    />
  );
}
