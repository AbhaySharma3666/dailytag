export default function FullScreenLoader() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
            <div className="flex flex-col items-center">
                {/* Spinner */}
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

                {/* Text */}
                <p className="mt-4 text-gray-700 text-lg font-medium">
                    Loading...
                </p>
            </div>
        </div>
    );
}
