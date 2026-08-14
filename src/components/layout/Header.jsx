import { Link } from "react-router-dom";
export default function Header() {
    return (
        <header className="bg-white shadow-sm mb-6">
            <div className="max-w-6xl mx-auto px-16 py-4">
                <Link to="/" className="text-xl font-bold text-gray-600">
                    BlogPlatform
                </Link>
            </div>
        </header>
    )
}