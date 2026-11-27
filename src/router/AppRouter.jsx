import { Routes, Route } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';
import { AnimatePresence } from "framer-motion";
import FullScreenLoader from '../components/ui/FullScreenLoader';
import MainLayout from '../layouts/MainLayout';
import GuestLayout from '../layouts/GuestLayout';
import ChatLayout from '../layouts/ChatLayout';
import useIsMobile from '../hooks/useIsMobile';
import PageTransition from '../components/ui/PageTransition';

export default function AppRouter() {
  const { user, loading } = useContext(AuthContext);
  const isMobile = useIsMobile();

  if (loading) return <FullScreenLoader />;


  return (
    <AnimatePresence mode="wait">
      <Routes>
        {user ? (
          <>
            {/* Mobile → separate chat */}
            {isMobile && (
              <Route
                path="/messages"
                element={
                  <PageTransition>
                    <ChatLayout />
                  </PageTransition>
                }
              />
            )}

            {/* Main app */}
            <Route path="/*" element={<MainLayout isMobile={isMobile} />} />
          </>
        ) : (
          <Route path="/*" element={<GuestLayout />} />
        )}
      </Routes>

    </AnimatePresence>

    // <MainLayout />
  );
}
