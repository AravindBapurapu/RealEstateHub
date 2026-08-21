import { Link } from 'react-router-dom';
export default function NotFound() {
    return <div className="page-state">
        <span className="big-404">404</span><h1>Page not found</h1>
        <p>The page you are looking for doesn't exist.</p>
        <Link className="primary-btn" to="/">Return home</Link></div>
}
