import { formatDate } from "../../utils/formatDate";
import { Link } from "react-router-dom";
export default function PostCard({ title, date, id }) {
    return (
        <div className="flex flex-col p-4 bg-white rounded-xl shadow-md min-h-[250px]">
            <h2 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h2>
            <div className="flex  justify-between mt-auto border-t-1 border-dashed border-gray-300 pt-2">
                <p className="text-base text-gray-500">{formatDate(date)}</p>
                <Link to={`/post/${id}`} className="text-orange-600 text-base font-medium hover:text-orange-800 hover:scale-105 active:scale-95 transition-all duration-200">Devamını Oku →</Link>
            </div>
        </div>
    );
}