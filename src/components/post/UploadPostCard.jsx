// src/components/upload/UploadPostCard.jsx
import { Plus } from "lucide-react";

export default function UploadPostCard({ onOpen }) {
    return (
        <div className="w-full mx-auto mb-2 hidden sm:block">
            <div
                onClick={onOpen}
                className="cursor-pointer bg-page border border-borderc rounded-card p-6 shadow-md hover:shadow-lg transition"
            >
                <div className="flex items-center gap-4">
                    <div
                        className="w-12 h-12 rounded-full bg-main-gradient flex items-center justify-center text-white"
                    >
                        <Plus size={22} />
                    </div>

                    <div>
                        <div className="text-base font-semibold text-text">
                            Create a post
                        </div>
                        <div className="text-sm text-muted">
                            Share a task and get help from nearby people
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


