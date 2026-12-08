import { Link } from "react-router-dom";
import homeIllustration from "../assets/home-illustration.png";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function HomePage() {

    // To determine whether the user has logged in and to obtain their name.
    const { user, isAuthenticated } = useContext(AuthContext);

    return (
        <main className="home-container">

            <section className="home-hero">


                <div className="home-content">
                    {/* Display different welcome messages based on authentication status */}
                    {isAuthenticated ? (
                        <>
                            <h1>Welcome Back, {user?.username}!</h1>
                            <h2>Ready to manage your projects?</h2>
                            <p>
                                Keep your tasks organized, track your progress,
                                and stay focused on your goals.
                            </p>
                        </>
                    ) : (
                        <>
                            <h1>Organize Your Projects. Achieve Your Goals.</h1>
                            <h2>Everything you need to keep your tasks under control.</h2>
                            <p>
                                Create projects, organize tasks, set deadlines,
                                and track your progress — all in one place.
                            </p>
                        </>
                    )}


                    {/* Display different navigation buttons based on authentication status */}
                    <div className="home-buttons">
                        {isAuthenticated ? (
                            <Link to="/dashboard" className="home-button primary">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/register" className="home-button primary">
                                    Get Started
                                </Link>
                                <Link to="/login" className="home-button secondary">
                                    Login
                                </Link>
                            </>
                        )}
                    </div>

                </div>

                {/* Decorative illustration */}
                <div className="home-image">
                    <img src={homeIllustration} alt="Project and task organization illustration" />
                </div>

            </section>
        </main>
    );
}

export default HomePage;