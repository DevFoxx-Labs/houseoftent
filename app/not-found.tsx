import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="container-camp py-20 text-center">
      <p className="eyebrow text-accent-text">404</p>
      <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-bold text-ink">This tent isn&rsquo;t pitched here</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-muted">The page you asked for doesn&rsquo;t exist. Our tents and pandals are on the home page.</p>
      <ButtonLink href="/" className="mt-7">
        Back to the camp
      </ButtonLink>
    </div>
  );
}
