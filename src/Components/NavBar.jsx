import { Link } from "react-router-dom"

function Navbar() {
    return (
        <nav>
            <div>
                <Link to="/">Home</Link>
                <Link to="/About">About</Link>
            </div>
        </nav>
    );
}
export default Navbar;
