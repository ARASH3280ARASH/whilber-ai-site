import Image from "next/image";

type Props = {
  variant?: "full" | "mark";
  className?: string;
  /** Accessible label */
  "aria-label"?: string;
  tone?: "light" | "dark";
};

const LOGO_SRC = "/brand/logo.png";

export function WhilberLogo({
  variant = "full",
  className = "",
  "aria-label": ariaLabel = "Whilber-AI",
  tone = "dark",
}: Props) {
  const textMain = tone === "light" ? "text-slate-50" : "text-[#0a2540]";
  const textMuted = tone === "light" ? "text-slate-300" : "text-slate-400";

  const markBox = (alt: string) => (
    <span className="relative inline-block h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <Image
        src={LOGO_SRC}
        alt={alt}
        fill
        sizes="40px"
        className="object-contain object-center"
        priority
      />
    </span>
  );

  if (variant === "mark") {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        {markBox(ariaLabel)}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      {markBox("")}
      <span className="inline-flex items-baseline whitespace-nowrap font-sans text-base font-bold leading-none sm:text-[17px]">
        <span className={textMain}>Whilber</span>
        <span className={`font-medium ${textMuted}`}>{" AI"}</span>
      </span>
    </span>
  );
}
