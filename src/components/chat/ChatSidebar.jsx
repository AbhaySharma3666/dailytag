import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";
import { useChat } from "../../context/ChatProvider";
import ChatCard from "./ChatCard";
import { ArrowLeft } from 'lucide-react';


export default function ChatSidebar() {

    const navigate = useNavigate();

    const {
        contacts,
        selectedContact,
        selectContact,
    } = useChat();   
    
    
    

    const { user: currentUser } = useAuth();

    function back(){
        navigate(-1);
    }

    return (
        <div className="w-full h-full bg-page flex flex-col">

            {/* Header */}
            <div className="
                px-5 py-4
                font-semibold text-lg
                text-text
                border-b border-borderc
                flex items-center
                bg-page gap-2
            ">
                <span>
                    <ArrowLeft size={20} onClick={back} />
                </span>
                Chats
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto scrollbar-min">

                {contacts?.map((contact) => (
                    <ChatCard
                        key={contact._id}
                        contact={contact}
                        currentUser={currentUser}
                        selected={selectedContact?._id === contact._id}
                        onSelect={selectContact}
                        formatTime={formatWhatsAppTimestamp}
                    />
                ))}

            </div>

        </div>
    );
}



const formatWhatsAppTimestamp = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);
    const now = new Date();

    const isToday =
        date.toDateString() === now.toDateString();

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);

    const isYesterday =
        date.toDateString() === yesterday.toDateString();

    const diffInMs = now - date;
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    if (isToday) {
        return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    }

    if (isYesterday) {
        return "Yesterday";
    }

    if (diffInDays < 7) {
        return date.toLocaleDateString([], {
            weekday: "long",
        });
    }

    return date.toLocaleDateString(); // fallback full date
};
