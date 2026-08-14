export default function CommentCard({ name, body }) {
    return (
        <div className="bg-gray-100 rounded-xl p-6 mb-4">
            <h3 className="font-semibold text-base mb-2">{name}</h3>
            <p className="text-sm text-gray-600">{body}</p>
        </div>
    )
}