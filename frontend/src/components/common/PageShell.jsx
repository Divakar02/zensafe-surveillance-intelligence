export default function PageShell({ children, eyebrow, title, description, action }) {
  return <section className="page-shell"><div className="page-heading"><div><div className="eyebrow">{eyebrow || "ZENSAFE WORKSPACE"}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>{children}</section>;
}
