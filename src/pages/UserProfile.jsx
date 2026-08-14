import UserProfileCard from "../components/ui/UserProfileCard"
import useFetch from "../hooks/useFetch"
import { getUserById } from "../api/userService"
import { useParams } from "react-router-dom"
import Loading from "../components/ui/Loading"
import ErrorMessage from "../components/ui/ErrorMessage"

export default function UserProfile() {
    const { id } = useParams();
    const { data: user, error, loading } = useFetch(() => getUserById(id));

    if (loading) {
        return <Loading />
    }
    if (error) {
        return <ErrorMessage
            message={error.message}
        />
    }
    return (
        <div>
            <UserProfileCard
                name={user.name}
                username={user.username}
                email={user.email}
                company={user.company}
            />
        </div>
    )
}