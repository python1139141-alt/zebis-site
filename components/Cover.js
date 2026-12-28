import { categoryBySlug } from "../lib/data";

// Clean editorial SVG panel per category: thin rules, simple shapes,
// blue/green only. No external images.
const SHAPES = {
  health: (
    <>
      <circle cx="150" cy="70" r="34" fill="none" strokeWidth="3" />
      <path d="M150 48v44M128 70h44" strokeWidth="6" />
    </>
  ),
  education: (
    <>
      <path d="M95 105V45l55 14 55-14v60l-55 14z" fill="none" strokeWidth="3" />
      <path d="M150 59v60" strokeWidth="3" />
    </>
  ),
  "social-justice": (
    <>
      <path d="M150 35v75M105 110h90M150 50l-42 0m42 0l42 0" strokeWidth="3" />
      <path d="M108 50l-18 34h36zM192 50l-18 34h36z" fill="none" strokeWidth="3" />
    </>
  ),
  environment: (
    <>
      <path d="M150 115V70" strokeWidth="4" />
      <path
        d="M150 72c-26 2-40-14-40-38 24-2 40 12 40 38zm0-8c0-24 14-38 38-40 2 24-12 40-38 40z"
        fill="none"
        strokeWidth="3"
      />
    </>
  ),
  "sustainable-communities": (
    <>
      <path d="M90 115V62l30-18v71M120 115V44l34 14v57M154 115V66l36-14v63" fill="none" strokeWidth="3" />
      <path d="M80 115h140" strokeWidth="3" />
    </>
  ),
  "economic-growth": (
    <>
      <path d="M85 115h135M100 115V88m32 27V72m32 43V56m32 59V40" strokeWidth="7" />
    </>
  ),
  "gender-equality": (
    <>
      <circle cx="128" cy="72" r="30" fill="none" strokeWidth="3" />
      <circle cx="176" cy="72" r="30" fill="none" strokeWidth="3" />
      <path d="M112 118h80" strokeWidth="3" />
    </>
  ),
};

export default function Cover({ categorySlug, large = false }) {
  const category = categoryBySlug(categorySlug);
  const accent = category?.accent === "green" ? "#0E9F6E" : "#0A4D8C";
  const deep = category?.accent === "green" ? "#0B6B4A" : "#062E52";
  const soft = category?.accent === "green" ? "#E9F5EF" : "#EAF1F8";
  return (
    <svg
      className={large ? "cover cover-large" : "cover"}
      viewBox="0 0 300 150"
      role="img"
      aria-label={`${category?.name || "ZEBIS"} illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="300" height="150" fill={soft} />
      {/* data-grid backdrop: faint rules + dots, like a chart sheet */}
      {[30, 60, 90, 120].map((y) => (
        <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#ffffff" strokeWidth="1" />
      ))}
      {[50, 100, 150, 200, 250].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="150" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
      ))}
      <circle cx="252" cy="34" r="46" fill={accent} opacity="0.10" />
      <circle cx="252" cy="34" r="46" fill="none" stroke={accent} strokeWidth="1" opacity="0.35" />
      <g stroke={deep} fill={accent} strokeLinecap="round" strokeLinejoin="round">
        {SHAPES[categorySlug] || SHAPES.health}
      </g>
      <rect x="0" y="145" width="196" height="5" fill={deep} />
      <rect x="196" y="145" width="104" height="5" fill={accent} />
    </svg>
  );
}
