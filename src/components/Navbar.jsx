import { Link } from 'react-router-dom';
export default function Navbar() {
  return <header className="navbar">
    <div className="nav-inner">
      <Link to="/" className="brand">
        <span className="brand-mark">E</span>
        <span>Estate<span>Hub</span>
        </span></Link>
      <nav><a href="#properties">Properties</a>
        <a href="#why-us">Why EstateHub</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="nav-cta" href="#properties">Explore Homes <span>→</span>
      </a>
    </div>
  </header>;
}
