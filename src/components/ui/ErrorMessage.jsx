export default function ErrorMessage({ message }) {
    return (
        <div className="max-w-lg mx-auto border-2 border-red-200 bg-red-50 p-4 rounded-sm">
            <p className="text-red-700 text-center font-medium py-8 ">Bir hata oluştu: {message}</p>
        </div>
    )
}