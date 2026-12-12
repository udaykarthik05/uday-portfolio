/**
 * Renders either a natural photographic/screenshot frame (when `src` is provided)
 * or a calm architectural placeholder indicating the drop-in file path.
 */
export default function AssetPlaceholder({
  src,
  alt,
  title,
  subtitle,
  replacePath,
  aspectClass = 'aspect-[16/10]',
  caption,
  className = '',
}) {
  if (src) {
    return (
      <figure className={`group ${className}`}>
        <div
          className={`overflow-hidden rounded-[2px] border border-[#D9D7D0] bg-[#EFECE6] ${aspectClass}`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        </div>
        {caption && (
          <figcaption className="mt-2.5 font-mono text-[11px] tracking-wide text-[#737373]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={className}>
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#D9D7D0] bg-[#EFECE6] p-6 sm:p-8 ${aspectClass}`}
      >
        <div className="flex items-center justify-between border-b border-[#D9D7D0] pb-3">
          <span className="font-mono text-[11px] tracking-widest text-[#737373] uppercase">
            Visual Frame
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#6F2632]" />
        </div>

        <div className="my-auto py-4">
          <p className="font-display text-lg font-medium text-[#171717] sm:text-xl">
            {title}
          </p>
          {subtitle && (
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#737373]">
              {subtitle}
            </p>
          )}
        </div>

        {replacePath && (
          <div className="border-t border-[#D9D7D0] pt-3 font-mono text-[11px] text-[#737373]">
            Asset slot: <span className="text-[#171717]">{replacePath}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 font-mono text-[11px] tracking-wide text-[#737373]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
