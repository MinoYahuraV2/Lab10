import { useState } from 'react';
const API = 'http://localhost:4000/api';
export default function AddPage() {
    const [form, setForm] = useState({ id: '', name: '', price: '', category: '', description: '', imageUrl: '' });
    const [msg, setMsg] = useState('');
    const [err, setErr] = useState('');
    async function submit(e) {
        e.preventDefault(); setMsg(''); setErr('');
        try {
            const res = await fetch(`${API}/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, price: Number(form.price) })
            });
            if (res.status === 201) {
                setMsg('Added product successfully');
                setForm({ id: '', name: '', price: '', category: '', description: '', imageUrl: '' });
            } else {
                const j = await res.json();
                throw new Error(j.error || 'Failed to add product');
            }
        } catch (e) { setErr(e.message); }
    }
    return (
        <form onSubmit={submit} className="space-y-3 max-w-md">
            <input className="border rounded px-3 py-2 w-full" placeholder="Product ID" value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} />
            <input className="border rounded px-3 py-2 w-full" placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value
            })} />
            <input type="number" className="border rounded px-3 py-2 w-full" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price:
                e.target.value })} />
            <input className="border rounded px-3 py-2 w-full" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category:
                e.target.value })} />
            <input className="border rounded px-3 py-2 w-full" placeholder="Image URL" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl:
                e.target.value })} />
            <textarea className="border rounded px-3 py-2 w-full" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description:
                e.target.value })} />
            <button className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
            {msg && <div className="text-green-700">{msg}</div>}
            {err && <div className="text-red-600">{err}</div>}
        </form>
    );
}