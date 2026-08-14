import { Link } from "react-router-dom";
export default function Header() {
    return (
        <header className="bg-white shadow-sm mb-6">
            <div className="max-w-6xl mx-auto px-16 py-4">
                <Link to="/" className="text-2xl font-bold text-gray-800">
                    <span>Blog</span><span className="text-orange-600">Platform</span>
                </Link>
            </div>
        </header>
    )
}