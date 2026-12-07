
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/pro-tasker-logo.png";

export default function NavBar() {

    const { user, isAuthenticated, logout } = useContext(AuthContext);

    function handleClick() {
        logout();
    }

    return (
        <nav className="navbar">

            {/* Brand */}
            <Link to="/" className="navbar-brand">
                 <img src={logo} alt="Pro-Tasker" />
            </Link>

            {/* Navigation links */}
            <ul className="navbar-links">

                {/* Navigation for authenticated users */}
                {isAuthenticated ? (
                    <>
                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        <li>
                            <Link to="/dashboard">Dashboard</Link>
                        </li>

                        <li>
                            <button onClick={logout} className="navbar-logout">
                                Logout
                            </button>
                        </li>

                        <li className="navbar-welcome">
                            Welcome {user?.username}!
                        </li>
                    </>
                ) : (
                    /* Navigation for unauthenticated users */
                    <>
                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        <li>
                            <Link to="/login">Login</Link>
                        </li>

                        <li>
                            <Link to="/register">Register</Link>
                        </li>
                    </>
                )}

            </ul>
        </nav>
    );
}