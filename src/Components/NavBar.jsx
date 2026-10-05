import { Link } from "react-router-dom"

function Navbar() {
    return (
        <nav>
            <div>
                <Link to="/">HomePage</Link>
                <Link to="/About">AboutPage</Link>
            </div>
        </nav>
    );
}
export default Navbar;
