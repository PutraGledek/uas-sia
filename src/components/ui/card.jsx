
export function Card({ className = "", children }) {
    return (
        <div className={`bg-white border border-blue-100 rounded-2xl shadow-md p-4 ${className}`}>
            {children}
        </div>
    );
}

export function CardHeader({ className = "", children }) {
    return (
        <div className={`mb-2 text-sm font-medium text-gray-600 ${className}`}>
            {children}
        </div>
    );
}

export function CardContent({ className = "", children }) {
    return (
        <div className={`text-gray-800 ${className}`}>
            {children}
        </div>
    );
}
