import { Outlet, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion";
import HeaderToggle from "../../components/ui/ToggleHeader"
import PageTransition from "../../components/ui/PageTransition"

const Dashboard = () => {
    const location = useLocation();
    return (
        <>
            <div className="min-h-screen">
                <HeaderToggle />

                {/* 🔥 ONLY animate nested content */}
                <AnimatePresence mode="wait">
                    <PageTransition key={location.pathname}>
                        <Outlet />
                    </PageTransition>
                </AnimatePresence>
            </div>
        </>

    )
}

export default Dashboard