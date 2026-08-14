export default function ErrorMessage({ message }) {
    return (
        <p className="text-red-600 text-center py-8 ">Bir hata oluştu: {message}</p>
    )
}