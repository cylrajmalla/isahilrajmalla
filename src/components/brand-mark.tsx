type BrandMarkProps = {
  size?: number;
  className?: string;
};

export function BrandMark({ size = 40, className = "" }: BrandMarkProps) {
  return (
    // Static local icon; a plain img avoids Workers image-optimizer coupling.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icon-192.png"
      alt=""
      width={size}
      height={size}
      className={`rounded-xl ${className}`.trim()}
    />
  );
}
