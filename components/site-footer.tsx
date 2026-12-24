import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© 2026 Dinupa Devinda, Colombo, Sri Lanka</p>
        <ul>
          <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={profile.links.kaggle} target="_blank" rel="noopener noreferrer">Kaggle</a></li>
          <li><a href={profile.links.email}>Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
