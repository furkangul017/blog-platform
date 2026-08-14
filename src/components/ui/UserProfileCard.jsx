export default function UserProfileCard({ name, username, email, company }) {

    return (
        <div className="flex flex-col gap-4 items-center 
        shadow-xl hover:shadow-2xl transition-shadow duration-300 max-w-[400px] py-20 px-8 mx-auto rounded-3xl bg-white">
            <div className="w-30 h-30 border-2 rounded-full border-orange-300 shadow-md mb-5 "></div>
            <p className="text-2xl font-semibold">{name}</p>
            <p className="text-gray-600">Username: <span className="text-gray-900 font-medium ml-2">{username}</span></p>
            <p className="text-gray-600">Email: <span className="text-gray-900 font-medium ml-2">{email}</span></p>
            <p className="text-gray-600">Company: <span className="text-gray-900 font-medium ml-2">{company.name}</span></p>
            <button className="bg-orange-600 text-white font-semibold rounded-4xl py-4 px-6 mt-5 hover:bg-orange-700 hover:scale-105 active:scale-95 duration-200 transition-all cursor-pointer">Follow {name}</button>

        </div>
    );
}