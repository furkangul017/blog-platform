import useFetch from "../hooks/useFetch";
import { getAllPosts } from "../api/postService";
import PostCard from "../components/ui/PostCard";
import Loading from "../components/ui/Loading";
import ErrorMessage from "../components/ui/ErrorMessage";
export default function Home() {
    const { data, error, loading } = useFetch(getAllPosts);
    if (loading) {
        return <Loading />
    }
    if (error) {
        return <ErrorMessage
            message={error.message}
        />
    }

    return (
        <div className=" max-w-6xl mx-auto px-16">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
                {data.map(post => (
                    <PostCard
                        key={post.id}
                        title={post.title}
                        date={post.date}
                        id={post.id}
                    />
                ))}
            </div>
        </div>
    )
}

