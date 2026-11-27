import {
    createContext,
    useContext,
    useEffect,
    useState,
    useMemo,
    useCallback,
    useRef,
} from "react";
import debounce from "lodash/debounce";
import { useAuth } from "./AuthProvider";
import { useSocket } from "./SocketContext";
import { useChatService } from "../hooks/useChatService";
import { useChatSocket } from "../hooks/useChatSocket";
import { completeTask } from "../api/private/tasksService";
import { uploadFilesApi } from "../api/private/chat";


const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
    const { user } = useAuth();
    const socket = useSocket();

    /* ================= STATE ================= */

    const [contacts, setContacts] = useState([]);
    const [selectedContact, setSelectedContact] = useState(null);

    // ✅ NEW (core fix)
    const [selectedChatId, setSelectedChatId] = useState(null);
    const [messagesByChatId, setMessagesByChatId] = useState({});
    const [loadingChatId, setLoadingChatId] = useState(null);

    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);

    const isTypingRef = useRef(false);

    /* ================= DERIVED ================= */

    const isAcceptedUser = useMemo(
        () => selectedContact?.acceptedBy?._id === user?._id,
        [selectedContact, user]
    );

    const isCompleted = useMemo(
        () => selectedContact?.status === "COMPLETED",
        [selectedContact]
    );

    const hasUnread = useMemo(() => {
        return contacts.some(c => c.unreadCount > 0);
    }, [contacts]);

    const isLocked = isCompleted;

    /* ================= SELECT CONTACT ================= */

    const selectContact = useCallback((contact) => {
        // ✅ HANDLE CLOSE (VERY IMPORTANT)
        if (!contact) {
            setSelectedContact(null);
            setSelectedChatId(null);

            // 👉 clean history (go back instead of stacking)
            if (window.history.state?.chatOpen) {
                window.history.back();
            }

            return;
        }

        if (!contact?._id) return;

        // ✅ OPEN CHAT
        setSelectedContact(contact);
        setSelectedChatId(contact._id);

        // 👉 push history ONLY when opening
        window.history.pushState({ chatOpen: true }, "");

        setContacts(prev =>
            prev.map(c =>
                c._id === contact._id
                    ? { ...c, unreadCount: 0 }
                    : c
            )
        );

        setTyping(false);
    }, []);

    /* ================= SERVICES ================= */

    const {
        fetchContacts,
        fetchMessages,
        sendFirstMessage,
        sendMessageApi,
        markMessageRead,
    } = useChatService({
        setContacts,
        selectContact,
    });

    /* ================= LOAD CONTACTS ================= */

    useEffect(() => {
        if (!user?._id) return;
        fetchContacts();
    }, [user?._id]);

    /* ================= LOAD MESSAGES (FIXED) ================= */

    useEffect(() => {
        if (!selectedChatId) return;

        // ✅ cache hit → skip fetch
        if (messagesByChatId[selectedChatId]) return;

        setLoadingChatId(selectedChatId);

        fetchMessages(selectedChatId).then((msgs) => {
            setMessagesByChatId(prev => ({
                ...prev,
                [selectedChatId]: msgs || [],
            }));

            setLoadingChatId(null);
        });
    }, [selectedChatId, messagesByChatId, fetchMessages]);

    /* ================= CURRENT MESSAGES ================= */

    const messages = messagesByChatId[selectedChatId] || [];

    /* ================= UPDATE CONTACT ORDER ================= */

    const updateContactToTop = useCallback(
        (messageData) => {
            if (!messageData?.taskId) return;

            setContacts(prev => {
                const index = prev.findIndex(
                    c => c._id === messageData.taskId
                );
                if (index === -1) return prev;

                const isOwn =
                    messageData?.senderId === user?._id;

                const updated = {
                    ...prev[index],
                    lastMessage: {
                        message: messageData?.message,
                        createdAt: messageData?.createdAt,
                    },
                    unreadCount:
                        selectedChatId === messageData?.taskId || isOwn
                            ? 0
                            : (prev[index]?.unreadCount || 0) + 1,
                };

                return [
                    updated,
                    ...prev.filter((_, i) => i !== index),
                ];
            });
        },
        [selectedChatId, user?._id]
    );

    /* ================= SOCKET ================= */

    useChatSocket({
        socket,
        user,
        selectedContact,
        setMessages: setMessagesByChatId, // ✅ pass new setter
        updateContactToTop,
        markMessageRead,
        setTyping,
    });


    /* ================= UPLOAD FILES ================= */

    const uploadFiles = async (files) => {
        if (!files.length) return [];
        return await uploadFilesApi(files);
    };

    /* ================= SEND MESSAGE ================= */

    const sendMessage = useCallback(
        async ({ attachments = [] } = {}) => {
            if (!selectedChatId) return;

            const messageText = input.trim();

            // ❌ block invalid
            if (!messageText && attachments.length === 0) return;

            const tempId = `temp-${Date.now()}`;

            const optimistic = {
                _id: tempId,
                message: messageText || "Attachment",
                attachments: attachments.map(file => ({
                    url: URL.createObjectURL(file),
                })),
                createdAt: new Date().toISOString(),
                fromSelf: true,
                status: "sending",
            };

            // ✅ optimistic UI
            setMessagesByChatId(prev => ({
                ...prev,
                [selectedChatId]: [
                    ...(prev[selectedChatId] || []),
                    optimistic,
                ],
            }));

            // ✅ store BEFORE clearing
            const textToSend = messageText;
            setInput("");

            try {
                /* ================= STEP 1: UPLOAD ================= */

                let uploadedUrls = [];

                if (attachments.length > 0) {
                    const uploadRes = await uploadFilesApi(attachments);

                    uploadedUrls = uploadRes.map(file => file.url); // 🔥 FIX
                }

                // 🔥 ensure it's array
                if (!Array.isArray(uploadedUrls)) {
                    console.error("Upload response invalid:", uploadedUrls);
                    throw new Error("Upload failed");
                }


                /* ================= STEP 2: RECEIVER ================= */

                let receiverId = null;

                if (selectedContact?.creator?._id === user?._id) {
                    receiverId = selectedContact?.acceptedBy?._id;
                } else {
                    receiverId = selectedContact?.creator?._id;
                }

                if (!receiverId) {
                    console.error("receiverId missing", selectedContact);
                    throw new Error("receiverId missing");
                }

                /* ================= STEP 3: FINAL MESSAGE ================= */

                const finalMessage =
                    textToSend || (uploadedUrls.length > 0 ? "Attachment" : "");

                if (!finalMessage) {
                    console.error("message missing");
                    throw new Error("message missing");
                }

                /* ================= DEBUG (IMPORTANT) ================= */
                // console.log("FINAL PAYLOAD:", {
                //     message: finalMessage,
                //     taskId: selectedChatId,
                //     toUserId: receiverId,
                //     attachments: uploadedUrls,
                // });

                /* ================= STEP 4: SEND ================= */

                const realMessage = await sendMessageApi({
                    message: finalMessage,
                    taskId: selectedChatId,
                    toUserId: receiverId,
                    attachments: uploadedUrls,
                });

                // console.log(uploadedUrls);

                /* ================= SUCCESS ================= */

                setMessagesByChatId(prev => ({
                    ...prev,
                    [selectedChatId]: prev[selectedChatId].map(m =>
                        m._id === tempId ? realMessage : m
                    ),
                }));

                updateContactToTop(realMessage);

                socket?.emit("send_message", {
                    ...realMessage,
                    senderId: user?._id,
                });

            } catch (err) {
                console.error("Send failed:", err);

                setMessagesByChatId(prev => ({
                    ...prev,
                    [selectedChatId]: prev[selectedChatId].filter(
                        m => m._id !== tempId
                    ),
                }));
            }
        },
        [
            input,
            selectedChatId,
            selectedContact,
            user?._id,
            socket,
            sendMessageApi,
            updateContactToTop,
        ]
    );

    /* ================= COMPLETE TASK ================= */

    const completeCurrentTask = useCallback(async () => {
        if (!selectedContact?._id) return;

        try {
            await completeTask(selectedContact._id);

            setSelectedContact(prev => ({
                ...prev,
                status: "COMPLETED",
            }));

            setContacts(prev =>
                prev.map(c =>
                    c._id === selectedContact._id
                        ? { ...c, status: "COMPLETED" }
                        : c
                )
            );

        } catch (err) {
            console.error("Failed to complete task", err);
        }
    }, [selectedContact]);

    /* ================= TYPING ================= */

    const stopTypingRef = useRef();

    useEffect(() => {
        stopTypingRef.current = debounce(() => {
            if (!selectedContact || !socket) return;

            const receiverId =
                selectedContact?.acceptedBy?._id === user?._id
                    ? selectedContact?.creator?._id
                    : selectedContact?.acceptedBy?._id;

            socket.emit("typing", {
                taskId: selectedContact._id,
                senderId: user?._id,
                receiverId,
                start: false,
            });

            isTypingRef.current = false;
        }, 2000);

        return () => stopTypingRef.current?.cancel();
    }, [socket, selectedContact, user]);

    const handleInputChange = useCallback((e) => {
        const value = e.target.value;
        setInput(value);

        if (!isTypingRef.current && selectedContact && socket) {
            const receiverId =
                selectedContact?.acceptedBy?._id === user?._id
                    ? selectedContact?.creator?._id
                    : selectedContact?.acceptedBy?._id;

            socket.emit("typing", {
                taskId: selectedContact._id,
                senderId: user?._id,
                receiverId,
                start: true,
            });

            isTypingRef.current = true;
        }

        stopTypingRef.current?.();
    }, [selectedContact, socket, user]);

    /* ================= CONTEXT ================= */

    const value = useMemo(() => ({
        contacts,
        setContacts,
        selectedContact,
        selectedChatId,        // ✅ expose
        loadingChatId,         // ✅ expose
        selectContact,
        messages,
        sendFirstMessage,
        input,
        typing,
        setTyping,
        sendMessage,
        handleInputChange,
        isAcceptedUser,
        isCompleted,
        isLocked,
        completeCurrentTask,
        hasUnread
    }), [
        contacts,
        selectedContact,
        selectedChatId,
        loadingChatId,
        messages,
        sendFirstMessage,
        input,
        typing,
        sendMessage,
        selectContact,
        handleInputChange,
        isAcceptedUser,
        isCompleted,
        isLocked,
        completeCurrentTask,
        hasUnread
    ]);

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error("useChat must be used inside ChatProvider");
    }
    return context;
};