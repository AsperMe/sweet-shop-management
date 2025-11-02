import axios from "axios";
import { useEffect, useState } from "react";
import SweetCard from "./SweetCard";

export default function Sweets() {
    const [sweets, setSweets] = useState([]);

    useEffect(() => {
    axios.get("http://localhost:8000/sweets")
        .then((res) => setSweets(res.data))
        .catch(() => alert("Failed to load sweets"));
    }, []);

    return (
    <div className="p-4">
        <h2 className="text-2xl mb-4">Available Sweets 🍭</h2>
        <div className="grid grid-cols-2 gap-4">
        {sweets.map((sweet) => (
            <SweetCard key={sweet.id} sweet={sweet} />
        ))}
        </div>
    </div>
    );
}
