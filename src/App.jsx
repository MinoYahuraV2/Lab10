import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';
import AddPage from './pages/AddPage';

export default function App() {
    return (
        <BrowserRouter>
            <div className="max-w-4xl mx-auto p-4">
                <nav className="flex gap-4 mb-6">
                    <Link to="/">Products</Link>
                    <Link to="/add">Add Product</Link>
                </nav>
                <Routes>
                    <Route path="/" element={<ListPage />} />
                    <Route path="/product/:id" element={<DetailPage />} />
                    <Route path="/add" element={<AddPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}