import axios from "axios";
import { useState } from "react";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.post("http://localhost:8000/login",
        new URLSearchParams({ username, password })
    );
    localStorage.setItem("token", res.data.access_token);
    alert("Login successful!");
    } catch {
    alert("Invalid credentials!");
    }
};

return (
    <form onSubmit={handleLogin} className="p-4 max-w-sm">
    <h2 className="text-xl mb-2">Login</h2>
    <input placeholder="Username" className="block mb-2 border p-1 w-full"
        value={username} onChange={(e) => setUsername(e.target.value)} />
    <input type="password" placeholder="Password" className="block mb-2 border p-1 w-full"
        value={password} onChange={(e) => setPassword(e.target.value)} />
    <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
    </form>
);
}
