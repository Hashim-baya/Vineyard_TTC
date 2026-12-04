import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

/**
 * Renders a Font Awesome 6 Free icon (the same icon set the original site loads as a web font)
 * as inline SVG, sized to the surrounding font size like the original `<span class="fa…">`.
 * Font Awesome Free icons: CC BY 4.0 (https://fontawesome.com/license/free).
 */
export function Icon({ icon, className, title }: { icon: IconDefinition; className?: string; title?: string }) {
  const [width, height, , , path] = icon.icon;
  const paths = Array.isArray(path) ? path : [path];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={{ height: "1em", width: `${(width / height).toFixed(4)}em`, display: "inline-block", verticalAlign: "-0.125em", overflow: "visible" }}
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
