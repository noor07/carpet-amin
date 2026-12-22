import Image from "@/components/Image";

const sources = {
  dark: "/images/sundus-logo.png",
  light: "/images/sundus-logo-white.png",
};

// Full SUNDUS lockup (wordmark, knot emblem, and tagline) on a transparent background.
// Size it with a height or width class; the other dimension follows the 1800×369 aspect.
export default function Logo({
  variant = "dark",
  priority = false,
  className = "",
}: {
  variant?: "dark" | "light";
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={sources[variant]}
      alt="SUNDUS — Collectible Rugs & Interiors"
      width={1800}
      height={369}
      priority={priority}
      className={className}
    />
  );
}
