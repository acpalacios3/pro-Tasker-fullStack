import { Link } from "react-router-dom";
import homeIllustration from "../assets/home-illustration.png";

function HomePage() {
    return (
        <main className="home-container">
            <section className="home-hero">

                
                <div className="home-content">
                    <h1>Organize Your Projects. Achieve Your Goals.</h1>

                    <h2>Everything you need to keep your tasks under control.</h2>

                    <p>
                        Create projects, organize tasks, set deadlines,
                        and track your progress — all in one place.
                    </p>

                    {/* navigation buttons */}
                    <div className="home-buttons">
                        <Link to="/register" className="home-button primary">
                            Get Started
                        </Link>

                        <Link to="/login" className="home-button secondary">
                            Login
                        </Link>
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