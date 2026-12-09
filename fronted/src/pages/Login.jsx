import { useState, useContext } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

export default function Login({ setUser }) {

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // use useContext to access data and functions from the context
    const { login } = useContext(AuthContext);

    const [errors, setErrors] = useState({
        email: "",
        password: "",
        server: ""
    });

    const [form, setForm] = useState({
        password: '',
        email: ''
    });

    const navigate = useNavigate();

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        setErrors({
            ...errors,
            [e.target.name]: "",
            server: ""
        });

    }

    // handle user login and call loginuser login User service
    async function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {
            email: "",
            password: "",
            server: ""
        };


        // Validate email
        if (!form.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!emailValid.test(form.email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        // Validate password
        if (!form.password.trim()) {
            newErrors.password = "Password is required.";
        }

        setErrors(newErrors);

        // Stop submission if there are validation errors
        if (Object.values(newErrors).some(error => error !== "")) {
            return;
        }


        try {
            // send off our form data to our login route (in our backend)
            const data = await loginUser(form);
            console.log(data);

            login(data.user, data.token);

            // navigate the user to the HomePage
            navigate("/")

        } catch (error) {
            console.error(error.message);

            setErrors({
                email: "",
                password: "",
                server: error.message
            });
        }
    }

    return (
        <main className="login-container">
            <section className="login-card">

                <h1>Welcome Back!</h1>

                <p>Log in to continue managing your projects.</p>

                <form onSubmit={handleSubmit} className="login-form" noValidate>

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
                        {errors.email && (
                            <p className="error-message">{errors.email}</p>
                        )}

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
                        {errors.password && (
                            <p className="error-message">{errors.password}</p>
                        )}
                    </div>

                    <button type="submit" className="login-button">
                        Login
                    </button>

                    {/* Display Login error */}
                    {errors.server && (
                        <p className="error-message">{errors.server}</p>
                    )}

                </form>
            </section>
        </main>
    );
}