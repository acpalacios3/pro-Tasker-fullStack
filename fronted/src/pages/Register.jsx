import { useState } from "react";
import { registerUser } from "../services/authService";

export default function Register() {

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

        try {
            // send off our form data to our register route (in our backend)
            const data = await registerUser(form);
            console.log(data);
        } catch (error) {
            console.error(error.message);
        }
    }

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>


                <label htmlFor="username">Username:</label>
                <input
                    name="username"
                    onChange={handleChange}
                    value={form.username}
                    id="username"
                    type="text"
                    required
                />

                <label htmlFor="password">Password:</label>
                <input
                    name="password"
                    onChange={handleChange}
                    value={form.password}
                    id="password"
                    type="password"
                    required
                />

                <label htmlFor="email">Email:</label>
                <input
                    name="email"
                    onChange={handleChange}
                    value={form.email}
                    id="email"
                    type="email"
                    required
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}