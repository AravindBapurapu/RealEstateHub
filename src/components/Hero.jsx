import { Search } from 'lucide-react';
export default function Hero({ search, setSearch }) {
  return <section className="hero">
    <div className="hero-overlay" />
    <div className="hero-content">
      <div className="eyebrow">REAL ESTATE, SIMPLIFIED</div>
      <h1>Find a place<br /><em>you'll love.</em></h1>
      <p>Discover thoughtfully selected homes, apartments and commercial spaces across India's most exciting cities.</p>
      <div className="hero-search"><Search size={21} />
        <input value={search} onChange={
          (e) => setSearch(e.target.value)
        } placeholder="Search by property, city or location..." />
        <a href="#properties">Search</a></div><div className="hero-stats">
        <div>
          <strong>16+</strong>
          <span>Properties</span>
        </div>
        <div>
          <strong>8</strong>
          <span>Cities</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Curated listings</span>
        </div>
      </div>
    </div>
  </section>;
}