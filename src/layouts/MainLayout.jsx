import { Route, Routes, Navigate, useLocation as useRouterLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { AnimatePresence } from "framer-motion";

import Navbar from "../components/NavbarPrivate";
import MainToastHost from "../components/ui/MainToastHost";

import HomeFeed from "../pages/private/HomeFeed";
import ProfilePage from "../pages/private/ProfilePage";
import WalletPage from "../pages/private/WalletPage";

import Dashboard from "../pages/private/Dashboard";
import CreatorDashboard from "../pages/private/tasks/CreatorDashboard";
import AssignedDashboard from "../pages/private/tasks/AssignedDashboard";

import useLocation from "../hooks/useLocation";
import useLocationSync from "../hooks/useLocationSync";
import PageTransition from "../components/ui/PageTransition";
import BottomNav from "../components/BottomNav";
import ChatPage from "../pages/private/ChatPage";
import ScrollToTop from "../components/ui/ScrollToTop";

const MainLayout = ({ isMobile }) => {
  const { user } = useContext(AuthContext);
  const { location } = useLocation();

  const routerLocation = useRouterLocation();
  const isChatPage = routerLocation.pathname === "/messages";

  useLocationSync({
    location,
    isLoggedIn: !!user,
  });

  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-surface">

      <ScrollToTop />

      {/* Top UI */}
      <MainToastHost />
      {!(isMobile && isChatPage) && <Navbar />}



      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        <main
          id="scroll-container"
          className="h-full mt-12 overflow-y-auto">

          <AnimatePresence mode="wait">
            <Routes location={routerLocation} key={routerLocation.pathname}>

              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomeFeed />
                  </PageTransition>
                }
              />

              <Route
                path="/profile"
                element={
                  <PageTransition>
                    <ProfilePage />
                  </PageTransition>
                }
              />

              <Route path="/dashboard" element={<Dashboard />}>
                <Route index element={<Navigate to="myfeeds" replace />} />
                <Route path="posts" element={<CreatorDashboard />} />
                <Route path="myfeeds" element={<AssignedDashboard />} />
              </Route>

              <Route
                path="/messages"
                element={
                  <PageTransition>
                    <ChatPage />
                  </PageTransition>
                }
              />

              <Route
                path="/wallet"
                element={
                  <PageTransition>
                    <WalletPage />
                  </PageTransition>
                }
              />

            </Routes>
          </AnimatePresence>

        </main>
      </div>

      {/* Bottom UI */}
      {!(isMobile && isChatPage) && <BottomNav />}
    </div>
  );
}

export default MainLayout;