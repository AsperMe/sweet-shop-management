import axios from "axios";

export default function SweetCard({ sweet }) {
    const handleBuy = async () => {
    try {
        const token = localStorage.getItem("token");
        await axios.post(`http://localhost:8000/sweets/${sweet.id}/purchase`, null, {
        headers: { Authorization: `Bearer ${token}` },
        });
        alert("Sweet purchased!");
        window.location.reload();
    } catch {
        alert("Purchase failed. Maybe out of stock or not logged in.");
    }
    };

    return (
    <div className="border rounded p-3 shadow">
        <h3 className="font-semibold">{sweet.name}</h3>
        <p>{sweet.category}</p>
        <p>₹{sweet.price} — Qty: {sweet.quantity}</p>
        <button
        className="mt-2 px-3 py-1 bg-pink-600 text-white rounded"
        onClick={handleBuy}
        disabled={sweet.quantity <= 0}
        >
        {sweet.quantity > 0 ? "Buy" : "Out of stock"}
        </button>
    </div>
    );
}
