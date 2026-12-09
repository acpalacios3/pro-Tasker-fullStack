import { useState } from "react";
import { registerUser } from "../services/authService";

export default function Register() {

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const [errors, setErrors] = useState({
        username: "",
        email: "",
        password: "",
        server: ""
    });

    const [success, setSuccess] = useState("");

    // create a state called 'form' that stores the data entered by the user
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        // Clear the field error when the user starts typing
        setErrors({
            ...errors,
            [e.target.name]: "",
            server: ""
        });

        setSuccess("");
    }


    // handle user registration and call registerUser service
    async function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {
            username: "",
            email: "",
            password: "",
            server: ""
        };

        // Validate username
        if (!form.username.trim()) {
            newErrors.username = "Username is required.";
        }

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
        setSuccess("");

        // Stop submission if there are validation errors
        if (Object.values(newErrors).some(error => error !== "")) {
            return;
        }

        try {
            // Send form data to the register route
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

            setErrors({
                username: "",
                email: "",
                password: "",
                server: error.message
            });
        }
    }



    return (
        <main className="register-container">
            <section className="register-card">

                <h1>Create Your Account</h1>
                <p>Use Pro-Tasker and start organizing your projects.</p>

                <form onSubmit={handleSubmit} className="register-form" noValidate>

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
                        {errors.username && (
                            <p className="error-message">{errors.username}</p>
                        )}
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

                    <button type="submit" className="register-button">
                        Register
                    </button>

                    {/* Display registration error */}
                    {errors.server && (
                        <p className="form-error">{errors.server}</p>
                    )}

                    {/* Display registration successfully */}
                    {success && <p className="form-success">{success}</p>}

                </form>
            </section>
        </main>
    );
}
