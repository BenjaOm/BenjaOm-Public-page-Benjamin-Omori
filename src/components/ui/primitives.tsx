import type { ReactNode, HTMLAttributes, AnchorHTMLAttributes } from "react";
export function Container({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`container ${className}`} {...props}>
      {children}
    </div>
  );
}
export function SectionContainer({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section className={`section ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
export function SectionHeader({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-header">
      <div className="eyebrow">
        <span>{number} /</span> {eyebrow}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
}) {
  return (
    <a className={`button ${variant} ${className}`} {...props}>
      {children}
    </a>
  );
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}
export function TechnologyBadge({ name }: { name: string }) {
  return <Badge>{name}</Badge>;
}
export function Card({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <article className={`card ${className}`} {...props}>
      {children}
    </article>
  );
}
