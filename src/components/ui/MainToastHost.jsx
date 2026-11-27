import { Toaster } from "react-hot-toast";

export default function MainToastHost() {
    return (
        <Toaster
            position="top-center"
            gutter={8}
            toastOptions={{
                duration: 2500,

                style: {
                    background: "var(--surface)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                },

                error: {
                    style: {
                        border: "1px solid var(--color-primary-400)",
                    },
                    iconTheme: {
                        primary: "var(--color-primary-500)",
                        secondary: "var(--surface)",
                    },
                },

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
