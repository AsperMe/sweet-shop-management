import axios from "axios";
import { useState } from "react";

export default function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
    e.preventDefault();
    try {
        await axios.post("http://localhost:8000/register", { username, password });
        alert("Registration successful! You can now log in.");
    } catch {
        alert("User already exists!");
    }
};

return (
    <form onSubmit={handleRegister} className="p-4 max-w-sm">
        <h2 className="text-xl mb-2">Register</h2>
        <input placeholder="Username" className="block mb-2 border p-1 w-full"
        value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" className="block mb-2 border p-1 w-full"
        value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="bg-green-600 text-white px-4 py-2 rounded">Register</button>
    </form>
    );
}
