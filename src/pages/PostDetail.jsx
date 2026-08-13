import { useParams } from "react-router-dom"
import { getPostById, getCommentsByPostId } from "../api/postService"
import useFetch from "../hooks/useFetch"
import CommentCard from "../components/ui/CommentCard";

export default function PostDetail() {
    const { id } = useParams();
    const { data: post, error: postError, loading: postLoading } = useFetch(() => getPostById(id));
    const { data: comments, error: commentsError, loading: commentsLoading } = useFetch(() => getCommentsByPostId(id));
    if (postLoading || commentsLoading) {
        return <p>Yükleniyor...</p>
    }
    if (postError || commentsError) {
        return <p> Bir hata oluştu.</p>
    }
    return (
        <div>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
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