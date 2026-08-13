import useFetch from "../hooks/useFetch";
import { getAllPosts } from "../api/postService";
import PostCard from "../components/ui/PostCard";
export default function Home() {
    const { data, error, loading } = useFetch(getAllPosts);
    if (loading) {
        return <p>Yükleniyor...</p>
    }
    if (error) {
        return <p>Bir hata oluştu: {error.message}</p>
    }

    return (
        <div className=" max-w-6xl mx-auto px-16">
            <h1>Anasayfa</h1>
            <div className="grid grid-cols-3 gap-6 ">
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

