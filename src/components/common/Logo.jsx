import { LOGO_SRC, LOGO_CREAM_SRC } from "@/lib/constants";
// Cut from the supplied artwork; width is auto so proportions are preserved (1361x260 source).
export default function Logo({ className = "h-7", cream = false }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={cream ? LOGO_CREAM_SRC : LOGO_SRC} alt="Property Treat" width="1361" height="260" className={`${className} w-auto`} />
  );
}
