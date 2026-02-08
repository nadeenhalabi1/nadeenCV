import './Sidebar.css'

export default function Sidebar({ contact }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <h1 className="sidebar-name">Nadeen Halabi</h1>
        <p className="sidebar-tagline">Software Developer · B.Sc. Software Engineering</p>
        {contact && (
          <div className="sidebar-contact">
            <a href={`mailto:${contact.email}`} className="contact-link">{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="contact-link">{contact.phone}</a>
            <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer noopener" className="contact-link">LinkedIn</a>
            <a href={`https://${contact.github}`} target="_blank" rel="noreferrer noopener" className="contact-link">GitHub</a>
          </div>
        )}
      </div>
    </aside>
  )
}
