import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider } from "./context/AuthProvider";
import { SocketProvider } from "./context/SocketContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LocationProvider } from "./context/LocationContext";
import { ChatProvider } from "./context/ChatProvider";

const queryClient = new QueryClient();

export default function App() {
    const userId = "USER_ID";
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <SocketProvider userId={userId}>
                    <ThemeProvider>
                        <LocationProvider>
                            <BrowserRouter>
                                <ChatProvider>
                                    <AppRouter />
                                </ChatProvider>
                            </BrowserRouter>
                        </LocationProvider>
                    </ThemeProvider>
                </SocketProvider>
            </AuthProvider>
        </QueryClientProvider >
    );
}
