import { Link } from 'react-router-dom';

function NavBar() {
    return (
        <nav className="navbar">
            <Link className="brand" to="/">EventHub</Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/events">Events</Link>
                <Link to="/register">Register</Link>
            </div>
        </nav>
    );
}

export default NavBar;
