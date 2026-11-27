import { socketHost } from "../utils/constant";
import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext(null);

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ userId, children }) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        if (!userId) return;

        const newSocket = io(socketHost, {
            transports: ["websocket"],
        });

        newSocket.on("connect", () => {
            console.log("Connected:", newSocket.id);
        });

        newSocket.on("disconnect", () => {
            console.log("Disconnected");
        });

        setSocket(newSocket); // 🔥 This triggers re-render

        return () => {
            newSocket.disconnect();
        };
    }, [userId]);

    return (
        <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
    );
};
