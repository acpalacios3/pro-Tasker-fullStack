import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router";

export default function Login({ setUser }) {

    const [form, setForm] = useState({
        password: '',
        email: ''
    });

    const navigate = useNavigate();

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // handle user registration and call registerUser service
    async function handleSubmit(e) {
        e.preventDefault();

        try {
            // send off our form data to our login route (in our backend)
            const data = await loginUser(form);
            console.log(data);

            // navigate the user to the HomePage
            navigate("/")
        } catch (error) {
            console.error(error.message);
        }
    }

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="email">Email:</label>
                <input
                    name="email"
                    onChange={handleChange}
                    value={form.email}
                    id="email"
                    type="email"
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

                <button type="submit">Login</button>
            </form>
        </div>
    )
}