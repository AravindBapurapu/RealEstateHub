import { Link } from 'react-router-dom';
const money = (n) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(0)} L` : `₹${n.toLocaleString('en-IN')}`;
export default function PropertyCard({ property }) {
    return <article className="property-card">
        <Link to={`/property/${property.id}`} className="property-image-wrap">
            <img src={property.image} alt={property.name} /><span className="type-pill">
                {property.type}
            </span>
            <span className="image-arrow">↗</span>
        </Link><div className="card-body">
            <div className="card-top"><div>
                <h3>{property.name}</h3>
                <p className="location">⌖ {property.location}, {property.city}</p>
            </div>
                <strong className="price">{money(property.price)}</strong>
            </div>
            <div className="property-meta">
                <span>⌂ {property.bedrooms ? `${property.bedrooms} BHK` : 'Commercial'}</span>
                <span>◌ {property.bathrooms} Bath</span>
                <span>▣ {property.area.toLocaleString()} sq.ft.</span>
            </div><Link to={`/property/${property.id}`} className="details-link">View property <span>→</span>
            </Link>
        </div>
    </article>;
}
