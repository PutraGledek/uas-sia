export default function Navbar() {
    return (
        <header className="w-full bg-white border-b border-blue-100 shadow-sm px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-blue-700">Dashboard</h2>

            <div className="flex items-center gap-3">
                <span className="text-gray-600">Hi, User</span>
            </div>
        </header>
    );
}
