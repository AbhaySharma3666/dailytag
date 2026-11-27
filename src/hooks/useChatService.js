// hooks/useChatService.js
import { useCallback } from "react";
import {
    getContacts,
    getMessages,
    sendMessageApi,
    markMessageRead,
} from "../api/private/chat";

import { normalizeTaskToContact } from "../utils/normalizeContact";

export const useChatService = ({
    setContacts,
    selectContact,
}) => {

    /* ================= FETCH CONTACTS ================= */

    const fetchContacts = useCallback(async () => {
        const contacts = await getContacts();
        setContacts(contacts);
    }, [setContacts]);

    /* ================= FETCH MESSAGES (FIXED) ================= */

    // ✅ return data instead of mutating state
    const fetchMessages = useCallback(async (taskId) => {
        if (!taskId) return [];
        return await getMessages(taskId);
    }, []);

    /* ================= SEND FIRST MESSAGE ================= */

    const sendFirstMessage = useCallback(
        async ({ task, toUserId, message, attachments = [] }) => {
            if (!task?._id || !toUserId || !message?.trim()) {
                console.error("Invalid payload for first message", {
                    task,
                    toUserId,
                    message,
                });
                return null;
            }

            const realMessage = await sendMessageApi({
                taskId: task._id,
                toUserId,
                message,
                attachments: attachments, // File[] for UI preview
            });

            if (!realMessage?._id) {
                console.error("Failed to send first message", realMessage);
                return null;
            }

            const normalizedContact = normalizeTaskToContact(task);

            // ✅ Insert safely
            setContacts(prev => {
                const exists = prev.find(c => c._id === normalizedContact._id);
                if (exists) return prev;
                return [normalizedContact, ...prev];
            });

            // ✅ Select correct shape
            selectContact(normalizedContact);

            // ❗ DO NOT set messages here anymore
            // ChatProvider will handle caching & state

            return realMessage;
        },
        [setContacts, selectContact]
    );

    /* ================= EXPORT ================= */

    return {
        fetchContacts,
        fetchMessages,
        sendFirstMessage,
        sendMessageApi,
        markMessageRead,
    };
};