export default function Header({ title, subtitle }) {
  return <div className="legacy-header"><div className="eyebrow">ZENSAFE WORKSPACE</div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>;
}
