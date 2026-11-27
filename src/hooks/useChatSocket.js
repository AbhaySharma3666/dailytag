// hooks/useChatSocket.js
import { useEffect, useRef } from "react";

export const useChatSocket = ({
    socket,
    user,
    selectedContact,
    setMessages,
    updateContactToTop,
    markMessageRead,
    setTyping,
}) => {
    const isMounted = useRef(false);

    /* JOIN ROOM */
    useEffect(() => {
        if (!socket || !user?._id) return;
        socket.emit("join", user._id);
    }, [socket, user?._id]);

    /* RECEIVE MESSAGE */
    useEffect(() => {
        if (!socket) return;

        const handleReceive = async (data) => {
            if (data?.taskId === selectedContact?._id) {
                setMessages((prev) => ({
                    ...prev,
                    [data.taskId]: [
                        ...(prev[data.taskId] || []),
                        data,
                    ],
                }));

                await markMessageRead(data?._id);
            }

            updateContactToTop(data);
        };

        socket.on("receive_message", handleReceive);

        return () => {
            socket.off("receive_message", handleReceive);
        };
    }, [socket, selectedContact?._id, updateContactToTop, setMessages, markMessageRead]);

    /* TYPING LISTENER */
    useEffect(() => {
        if (!socket) return;

        const handleTyping = (data) => {
            if (
                data?.taskId === selectedContact?._id &&
                data?.senderId !== user?._id
            ) {
                setTyping(data?.start);
            }
        };

        socket.on("typing", handleTyping);

        return () => {
            socket.off("typing", handleTyping);
        };
    }, [socket, selectedContact?._id, user?._id]);
}; 