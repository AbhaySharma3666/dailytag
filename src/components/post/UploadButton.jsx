import { Plus } from "lucide-react"

export const Uploadbutton = ({ onOpen }) => {
    return (
        <div className="relative -top-2 rounded-full flex flex-1 justify-center">
            <button
                type="button"
                onClick={onOpen}
                aria-label="Create post"
                className="
                    w-12 h-12
                    rounded-full
                    bg-main-gradient
                    flex items-center justify-center
                    text-white shadow-lg
                    transition-transform duration-200
                "
            >
                <Plus size={22} />
            </button>
        </div>
    )
}
