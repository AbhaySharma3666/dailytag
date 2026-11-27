import { Route, Routes, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion";

import { Navbar } from "../components/guest-feed-UI/NavbarPublic"
import Footer from "../components/guest-feed-UI/Footer";

import PageTransition from "../components/guest-feed-UI/GuestPageTransition";
import GuestToast from "../components/guest-feed-UI/GuestToast";

import HomePage from "../pages/public/HomePage"
import AboutPage from "../pages/public/AboutPage"
import LoginPage from "../pages/public/LoginPage"
import RegisterPage from "../pages/public/RegisterPage"


const GuestLayout = () => {
  const location = useLocation();
  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-surface">

      {/* GLOBAL TOASTER — MOUNT ONCE */}
      <GuestToast />

      <Navbar />

      <div className="flex-1 overflow-hidden">
        <main
          id="scroll-container"
          className="h-full overflow-y-auto">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Routes>
            </PageTransition>
          </AnimatePresence>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default GuestLayout