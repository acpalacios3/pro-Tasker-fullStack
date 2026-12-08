import { useState, useContext } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

export default function Login({ setUser }) {

    // use useContext to access data and functions from the context
    const { login } = useContext(AuthContext);

    const [error, setError] = useState("");

    const [form, setForm] = useState({
        password: '',
        email: ''
    });

    const navigate = useNavigate();

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // handle user login and call loginuser login User service
    async function handleSubmit(e) {
        e.preventDefault();

        setError("");

        try {
            // send off our form data to our login route (in our backend)
            const data = await loginUser(form);
            console.log(data);

            login(data.user, data.token);

            // navigate the user to the HomePage
            navigate("/")
        } catch (error) {
            console.error(error.message);
            setError(error.message);
        }
    }

    return (
        <main className="login-container">
            <section className="login-card">

                <h1>Welcome Back!</h1>

                <p>Log in to continue managing your projects.</p>

                <form onSubmit={handleSubmit} className="login-form">

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            name="email"
                            onChange={handleChange}
                            value={form.email}
                            id="email"
                            type="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            name="password"
                            onChange={handleChange}
                            value={form.password}
                            id="password"
                            type="password"
                            required
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Login
                    </button>

                    {/* Display Login error */}
                    {error && <p className="form-error">{error}</p>}

                </form>
            </section>
        </main>
    );
}