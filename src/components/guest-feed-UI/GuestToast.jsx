import { Toaster } from "react-hot-toast";

export default function GuestToast() {
    return (
        <Toaster
            position="top-center"
            gutter={8}
            toastOptions={{
                duration: 3000,

                // Base toast style
                style: {
                    background: "var(--surface)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                },

                // Error toast
                error: {
                    style: {
                        border: "1px solid var(--color-primary-400)",
                    },
                    iconTheme: {
                        primary: "var(--color-primary-500)",
                        secondary: "var(--surface)",
                    },
                },

                // Success toast (future-ready)
                success: {
                    style: {
                        border: "1px solid var(--money)",
                    },
                    iconTheme: {
                        primary: "var(--money)",
                        secondary: "var(--surface)",
                    },
                },
            }}
        />
    );
}
