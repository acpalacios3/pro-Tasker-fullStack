import { useState } from "react";
import { registerUser } from "../services/authService";

export default function Register() {

    const [error, setError] = useState("");
    
    const [success, setSuccess] = useState("");

    // create a state called 'form' that stores the data entered by the user
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // handle user registration and call registerUser service
    async function handleSubmit(e) {
        e.preventDefault();

        setError("");

        try {
            // send off our form data to our register route (in our backend)
            const data = await registerUser(form);
            console.log(data);
                    
        // Clear the form
        setForm({
            username: "",
            email: "",
            password: ""
        });

        // Display success message
        setSuccess("Account created successfully! You can now log in using your new account.");

        } catch (error) {
            console.error(error.message);
            setError(error.message);
        }
    }

    return (
        <main className="register-container">
            <section className="register-card">

                <h1>Create Your Account</h1>
                <p>Use Pro-Tasker and start organizing your projects.</p>

                <form onSubmit={handleSubmit} className="register-form">

                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            name="username"
                            onChange={handleChange}
                            value={form.username}
                            id="username"
                            type="text"
                            required
                        />
                    </div>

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

                    <button type="submit" className="register-button">
                        Register
                    </button>

                    {/* Display registration error */}
                    {error && <p className="form-error">{error}</p>}
                    
                     {/* Display registration successfully */}
                    {success && <p className="form-success">{success}</p>}

                </form>
            </section>
        </main>
    );
}
