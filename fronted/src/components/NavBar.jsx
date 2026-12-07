
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function NavBar() {

    const { user, isAuthenticated, logout } = useContext(AuthContext);

    function handleClick() {
        logout();
    }

    return (
        
        <ul>
            <div>
                {isAuthenticated && "Welcome " + user?.username + "!"}
            </div>

            {isAuthenticated &&
                <>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li onClick={handleClick} id="logout">
                        Logout
                    </li>
                </>
            }

            {!isAuthenticated &&
                <>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/register">Register</Link>
                    </li>
                </>
            }
        </ul>
    );
}