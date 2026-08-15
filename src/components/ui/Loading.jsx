export default function Loading() {

    return (
        <div className="flex flex-col justify-center items-center min-h-screen ">
            <div className="w-20 h-20 border-4 border-dashed border-gray-200 border-t-orange-600 rounded-full animate-spin"></div>
            <p className="text-lg text-gray-600 font-semibold py-8">Yükleniyor...</p>
        </div>
    )
}