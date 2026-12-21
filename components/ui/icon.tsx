import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

type IconProps = {
  icon: IconSvgElement;
  size?: number;
  className?: string;
  strokeWidth?: number;
};

/**
 * Decorative Hugeicon (free, stroke rounded). Hidden from screen readers;
 * the surrounding control must carry the accessible name (aria-label or text).
 */
export function Icon({ icon, size = 20, className, strokeWidth = 1.5 }: IconProps) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}
