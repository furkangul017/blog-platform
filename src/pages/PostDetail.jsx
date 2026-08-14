import { Link, useParams } from "react-router-dom"
import { getPostById, getCommentsByPostId } from "../api/postService"
import useFetch from "../hooks/useFetch"
import CommentCard from "../components/ui/CommentCard";
import { getUserById } from "../api/userService";
import ErrorMessage from "../components/ui/ErrorMessage";

export default function PostDetail() {
    const { id } = useParams();
    const { data: post, error: postError, loading: postLoading } = useFetch(() => getPostById(id));
    const { data: comments, error: commentsError, loading: commentsLoading } = useFetch(() => getCommentsByPostId(id));
    const { data: author } = useFetch(() => {
        if (!post) return null;
        return getUserById(post.userId);
    }, [post]);
    if (postLoading || commentsLoading) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-8 animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-2/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-full mb-4"></div>
            </div>
        )
    }
    if (postError || commentsError) {
        return <ErrorMessage
            message="Bir hata oluştu."
        />
    }
    return (
        <div className="max-w-3xl mx-auto px-6 py-8">
            <h1 className="text-2xl font-bold mb-4 p-6">{post.title}</h1>
            {author && <p className="text-sm text-gray-500 mb-4 px-6">
                Yazar: <Link to={`/user/${author.id}`} className="text-orange-600 hover:text-orange-800 transition-colors duration-200 ">{author.name}</Link>
            </p>}
            <p className="text-lg text-gray-800 leading-relaxed mb-4 p-6 bg-white rounded-xl">{post.body}</p>
            <div>
                {comments.map(comment => (
                    <CommentCard
                        key={comment.id}
                        name={comment.name}
                        body={comment.body}
                    />
                ))}
            </div>
        </div>
    )
}