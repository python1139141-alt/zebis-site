import Image from "next/image";

// Real dummy photograph per article/category (free-license Unsplash,
// downloaded into public/images). next/image prepends the GitHub Pages
// basePath (/zebis-site) automatically in CI.
export default function Cover({ src, alt = "", large = false, priority = false }) {
  return (
    <Image
      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}`}
      alt={alt}
      width={900}
      height={large ? 560 : 520}
      priority={priority}
      sizes={large ? "(max-width: 1024px) 100vw, 820px" : "(max-width: 680px) 100vw, 420px"}
    />
  );
}
