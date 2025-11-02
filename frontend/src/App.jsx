import axios from "axios";
import { useEffect, useState } from "react";

export default function App() {
    const [sweets, setSweets] = useState([]);
    useEffect(() => {
    axios.get("http://localhost:8000/sweets").then((r) => setSweets(r.data));
}, []);
return (
    <div>
        <h1>🍭 Sweet Shop</h1>
        <ul>
        {sweets.map((s) => (
            <li key={s.id}>{s.name} - ₹{s.price} ({s.quantity} left)</li>
        ))}
        </ul>
    </div>
    );
}
