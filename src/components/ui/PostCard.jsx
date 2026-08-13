import { formatDate } from "../../utils/formatDate";
import { Link } from "react-router-dom";
export default function PostCard({ title, date, id }) {
    return (
        <div className="flex flex-col h-full p-4 bg-white rounded-xl shadow-md ">
            <h2 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h2>
            <p className="text-sm text-gray-500">{formatDate(date)}</p>
            <Link to={`/post/${id}`} className="text-blue-600 font-medium hover:text-blue-800 mt-auto ml-auto">Devamını Oku →</Link>
        </div>
    );
}