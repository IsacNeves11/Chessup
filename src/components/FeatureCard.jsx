function FeatureCard({ icon, iconClass, title, description, linkText, href, level }) {
  return (
    <article className="feature-card">
      <div className={"feature-icon " + iconClass} aria-hidden="true">{icon}</div>
      {level && <span className="difficulty">{level}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
      {href ? <a className="text-link" href={href}>{linkText}</a> : <span className="text-link">{linkText}</span>}
    </article>
  );
}

export default FeatureCard;