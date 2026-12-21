type EyebrowProps = {
  children: React.ReactNode;
  /** Adds the short accent rule after the text. */
  rule?: boolean;
  className?: string;
};

export function Eyebrow({ children, rule = false, className = "text-accent-text" }: EyebrowProps) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span>{children}</span>
      {rule && <span aria-hidden="true" className="ht-rule h-px w-10 bg-current" />}
    </p>
  );
}
