import { formatDate } from "../../utils/formatDate";
export default function PostCard({ title, date, id }) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{formatDate(date)}</p>
            <button>Devamını Oku</button>
        </div>
    );
}