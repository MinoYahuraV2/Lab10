import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
const API = 'http://localhost:4000/api';
export default function ListPage() {
    const [items, setItems] = useState([]);
    const [q, setQ] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
// Static fetch function (does not change reference) -> safe for eslint
    const doFetch = useCallback(async (query = "") => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(
                `${API}/products?q=${encodeURIComponent(query)}&limit=20`
            );
            if (!res.ok) throw new Error("Failed to load data");
            const json = await res.json();
            setItems(json.data || []);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, []);
// First load
    useEffect(() => {
        doFetch(); // Load with empty query first
    }, [doFetch]);
    return (
        <div className="space-y-4">
            <div className="flex gap-2">
                <input
                    className="border rounded px-3 py-2 flex-1"
                    placeholder="Search product name"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") doFetch(q);
                    }}
                />
                <button
                    className="px-4 py-2 bg-black text-white rounded"
                    onClick={() => doFetch(q)}
                >
                    Search
                </button>
            </div>
            {loading && <div>Loading...</div>}
            {error && <div className="text-red-600">{error}</div>}
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((it) => (
                    <li key={it.id} className="border rounded p-4">
                        <img
                            src={
                                it.imageUrl && it.imageUrl.trim()
                                    ? it.imageUrl
                                    : `https://placehold.co/600x400?text=${encodeURIComponent(
                                        it.name || "No Image"
                                    )}`
                            }
                            alt={it.name}
                            loading="lazy"
                            onError={(e) => {
                                e.currentTarget.src =
                                    "https://placehold.co/600x400?text=Image+unavailable";
                            }}
                            className="w-full aspect-[4/3] object-cover rounded mb-3 bg-gray-100"
                        />
                        <h3 className="font-semibold">{it.name}</h3>
                        <p className="text-sm text-gray-600">
                            ${new Intl.NumberFormat("th-TH").format(it.price)}
                        </p>
                        <Link className="text-blue-600 inline-block mt-2" to={`/product/${it.id}`}>
                            See details
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}