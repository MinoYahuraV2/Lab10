import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
const API = 'http://localhost:4000/api';
export default function DetailPage() {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        (async () => {
            try {
                const res = await fetch(`${API}/products/${id}`);
                if (!res.ok) throw new Error('Product not found');
                setItem(await res.json());
            } catch (e) { setError(e.message); }
        })();
    }, [id]);
    if (error) return <div className="text-red-600">{error}</div>;
    if (!item) return <div>Loading...</div>;
    return (
        <div className="space-y-2">
            <h2 className="text-2xl font-bold">{item.name}</h2>
            <div>Price: ${item.price}</div>
            <div>Category: {item.category || '-'}</div>
            <p className="text-gray-700">{item.description}</p>
        </div>
    );
}