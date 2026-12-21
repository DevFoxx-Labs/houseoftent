import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "./icon";

type Variant = "primary" | "secondary" | "inverse" | "ghost-inverse";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  secondary: "border border-ink/70 text-ink hover:bg-ink hover:text-paper",
  inverse: "bg-paper-raised text-ink hover:bg-white",
  "ghost-inverse": "border border-white/75 text-white hover:bg-white hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "min-h-9 px-4 py-1.5 text-sm",
  md: "min-h-11 px-5 py-2 text-[0.9375rem]",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  icon?: Parameters<typeof Icon>[0]["icon"];
  className?: string;
  style?: React.CSSProperties;
  /** External https link (WhatsApp): opens in a new tab without a referrer. */
  external?: boolean;
};

/**
 * Link styled as a button (DESIGN.md §5): rounded rectangle, never a pill.
 * In-page anchors and external links use a plain <a>; site routes use next/link.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  icon,
  className = "",
  style,
  external = false,
}: ButtonLinkProps) {
  const cls = `group inline-flex items-center justify-center gap-2 max-w-full rounded-lg text-center font-medium transition-colors duration-150 ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {icon && <Icon icon={icon} size={20} />}
      {children}
      {arrow && (
        <Icon
          icon={ArrowRight02Icon}
          size={18}
          className="transition-transform duration-150 ease-camp group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={style} className={cls}>
        {content}
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("tel:")) {
    return (
      <a href={href} style={style} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} style={style} className={cls}>
      {content}
    </Link>
  );
}
