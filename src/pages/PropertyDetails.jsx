import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getPropertyById } from '../services/propertyService';

const money = (n) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Crore` : n >= 100000 ? `₹${(n / 100000).toFixed(0)} Lakhs` : `₹${n.toLocaleString('en-IN')}`;
export default function PropertyDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [p, setP] = useState();
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState('');
    useEffect(() => {
        getPropertyById(id).then(x => {
            setP(x); if (x) setSelected(x.images?.[0] || x.image)
        }).finally(() => setLoading(false));
    }, [id]);
    if (loading) return <div className="page-state">
        <div className="spinner" />
        <h2>Loading property...</h2>
    </div>;
    if (!p)
        return <div className="page-state">
            <h1>Property not found</h1>
            <p>The property you requested does not exist.</p>
            <Link className="primary-btn" to="/">Back to properties</Link>
        </div>; return <main className="details-page">
            <div className="details-wrap">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back to listings</button>
                <div className="details-gallery"><div className="main-photo">
                    <img src={selected || p.image} alt={p.name} />
                    <span className="type-pill">{p.type}</span>
                </div>
                    <div className="thumbs">
                        {p.images.map((src, i) => <button className={selected === src ? 'active' : ''} key={src} onClick={() => setSelected(src)}>
                            <img src={src} alt={`${p.name} ${i + 1}`} /></button>)}
                    </div>
                </div>
                <div className="details-content">
                    <div className="details-main">
                        <span className="section-kicker">{p.city.toUpperCase()} · {p.location.toUpperCase()}</span>
                        <h1>{p.name}</h1>
                        <p className="address">⌖ {p.address}</p>
                        <div className="detail-stats"><span>
                            <b>{p.bedrooms || '—'}</b>
                            {p.bedrooms ? 'Bedrooms' : 'Use type'}</span>
                            <span>
                                <b>{p.bathrooms}</b>Bathrooms</span>
                            <span>
                                <b>{p.area.toLocaleString()}</b>Sq. Ft.</span></div>
                        <div className="detail-description"><h2>About this property</h2>
                            <p>{p.description}</p></div><div className="amenities">
                            <h2>Amenities</h2>
                            <div>{p.amenities.map(a => <span key={a}>✓ {a}</span>)}</div>
                        </div>
                    </div>
                    <aside className="price-card">
                        <span>ASKING PRICE</span>
                        <strong>{money(p.price)}</strong>
                        <p>Listed on {new Date(p.listedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                        <button onClick={() => alert('Contact Agent at +919xxxxx56.')}>Contact Agent</button>
                    </aside>
                </div>
            </div>
        </main>
}
