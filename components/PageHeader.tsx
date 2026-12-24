interface PageHeaderProps {
  breadcrumb?: string; // Optional now, kept for backward compatibility
  badge: string;
  title: string;
  description: string;
}

export function PageHeader({
  breadcrumb,
  badge,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="local-grid-bg relative border-b border-outline-variant bg-gradient-to-br from-mint-soft via-surface-subtle to-surface py-6 sm:py-8">
      <div className="container-desa">
        <div className="max-w-3xl space-y-4">
          <span className="badge-gold">{badge}</span>
          <h1 className="font-display text-display-lg-mobile text-on-surface md:text-headline-lg">
            {title}
          </h1>
          <p className="max-w-prose font-body text-body-lg text-on-surface-variant">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
