import './Section.css'

export default function Section({ id, title, children, className = '' }) {
  return (
    <section id={id || undefined} className={`section ${className}`.trim()}>
      <h2 className="section-title">{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  )
}
