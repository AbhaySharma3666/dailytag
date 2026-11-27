import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
    useMemo,
} from "react";
import { auth } from "../firebase/firebase";
import { signOut as fbSignOut, onIdTokenChanged } from "firebase/auth";
import { authWithFirebase } from "../api/private/auth";

const AUTH_TOKEN_KEY = "firebaseToken";

export const AuthContext = createContext(null);

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [firebaseUser, setFirebaseUser] = useState(null);
    const [backendUser, setBackendUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setTokenState] = useState(() => {
        return localStorage.getItem(AUTH_TOKEN_KEY) || null;
    });

    /* ================= TOKEN HANDLING ================= */

    const setToken = useCallback((newToken) => {
        setTokenState(newToken);

        try {
            if (newToken) {
                localStorage.setItem(AUTH_TOKEN_KEY, newToken);
            } else {
                localStorage.removeItem(AUTH_TOKEN_KEY);
            }
        } catch {}
    }, []);

    /* ================= BACKEND SYNC ================= */

    const syncBackendUser = useCallback(async (idToken, fbUser) => {
        if (!idToken) return;

        try {
            const body = {
                fullName: fbUser?.displayName,
                phone: fbUser?.phoneNumber || undefined,
            };

            const res = await authWithFirebase(body);

            const backendData = res?.data?.user || res?.data;

            if (backendData) {
                setBackendUser(backendData);
            }
        } catch (err) {
            console.error("Backend sync failed:", err);
            // Do NOT block UI
        }
    }, []);

    /* ================= FIREBASE LISTENER ================= */

    useEffect(() => {
        const unsubscribe = onIdTokenChanged(auth, async (fbUser) => {
            if (!fbUser) {
                // Logged out
                setFirebaseUser(null);
                setBackendUser(null);
                setToken(null);
                setLoading(false);
                return;
            }

            try {
                // DO NOT force refresh
                const idToken = await fbUser.getIdToken();

                // Set Firebase user immediately
                setFirebaseUser(fbUser);
                setToken(idToken);

                // Stop global loader immediately
                setLoading(false);

                // Sync backend in background
                syncBackendUser(idToken, fbUser);
            } catch (err) {
                console.error("Token fetch failed:", err);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, [setToken, syncBackendUser]);

    /* ================= LOGOUT ================= */

    const logout = useCallback(async () => {
        try {
            await fbSignOut(auth);
        } catch (err) {
            console.warn("Firebase signOut failed", err);
        }
        // Listener handles cleanup
    }, []);

    /* ================= DERIVED STATE ================= */

    const value = useMemo(
        () => ({
            firebaseUser,
            backendUser,
            token,
            loading,
            isAuthenticated: !!firebaseUser,
            logout,
            setBackendUser, // allow profile update to modify context directly
        }),
        [firebaseUser, backendUser, token, loading, logout]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}






// import { createContext, useContext, useEffect, useState, useCallback } from 'react';
// import { auth } from '../firebase/firebase';
// import { signOut as fbSignOut, onIdTokenChanged } from 'firebase/auth';
// import { authWithFirebase } from '../api/private/auth';

// const AUTH_TOKEN_KEY = 'firebaseToken';
// const AUTH_USER_KEY = 'authUser';


// export const AuthContext = createContext(null);

// export function useAuth() {
//     return useContext(AuthContext);
// }

// export function AuthProvider({ children }) {
//     const [user, setUser] = useState(() => {
//         try {
//             const raw = localStorage.getItem(AUTH_USER_KEY);
//             return raw ? JSON.parse(raw) : null;
//         } catch {
//             return null;
//         }
//     });

//     const [loading, setLoading] = useState(true);

//     const [tokenState, setTokenState] = useState(() =>
//         localStorage.getItem(AUTH_TOKEN_KEY)
//     );


//     // Persist user locally
//     const persistUser = useCallback((u) => {
//         setUser(u);
//         try {
//             if (u) localStorage.setItem(AUTH_USER_KEY, JSON.stringify(u));
//             else localStorage.removeItem(AUTH_USER_KEY);
//         } catch { }
//     }, []);

//     // Persist token locally
//     const setToken = useCallback((token) => {
//         try {
//             if (token) {
//                 localStorage.setItem(AUTH_TOKEN_KEY, token);
//                 setTokenState(token);
//             } else {
//                 localStorage.removeItem(AUTH_TOKEN_KEY);
//                 setTokenState(null);
//             }
//         } catch { }
//     }, []);

//     /**
//      * Backend sync (NON-BLOCKING)
//      * Runs after UI is already rendered.
//      */
//     const syncWithBackend = useCallback(async (idToken, firebaseUser) => {
//         if (!idToken) return;

//         try {
//             const body = {
//                 fullName: firebaseUser?.displayName,
//                 phone: firebaseUser?.phoneNumber || undefined,
//             };

//             const res = await authWithFirebase(body);

//             if (res?.data) {
//                 const backendUser = res.data.user || res.data;
//                 if (backendUser) {
//                     persistUser({
//                         ...firebaseUser,
//                         ...backendUser,
//                     });
//                 }
//             }
//         } catch (err) {
//             console.error('Backend sync failed:', err);
//             // Do NOT block UI if backend fails
//         }
//     }, [persistUser]);

//     /**
//      * Firebase Auth Listener
//      */
//     useEffect(() => {
//         const unsub = onIdTokenChanged(auth, async (firebaseUser) => {
//             if (firebaseUser) {
//                 try {
//                     // ✅ DO NOT force refresh
//                     const idToken = await firebaseUser.getIdToken();

//                     // ✅ Immediately set token & user
//                     setToken(idToken);
//                     persistUser(firebaseUser);

//                     // ✅ Stop loader immediately
//                     setLoading(false);

//                     // Only sync if we don't already have backend user id
//                     if (!user?.id) {
//                         syncWithBackend(idToken, firebaseUser);
//                     }

//                 } catch (e) {
//                     console.error('Token fetch failed:', e);
//                     setLoading(false);
//                 }
//             } else {
//                 // Logged out
//                 setToken(null);
//                 persistUser(null);
//                 setLoading(false);
//             }
//         });

//         return () => unsub();
//     }, [persistUser, setToken, syncWithBackend]);

//     /**
//      * Manual login (if needed)
//      */
//     const loginWithToken = useCallback(async (idToken, firebaseUser) => {
//         setToken(idToken);
//         persistUser(firebaseUser);
//         setLoading(false);

//         // Background sync
//         syncWithBackend(idToken, firebaseUser);
//     }, [persistUser, setToken, syncWithBackend]);

//     /**
//      * Logout
//      */
//     const logout = useCallback(async () => {
//         try {
//             await fbSignOut(auth);
//         } catch (e) {
//             console.warn('Firebase signOut failed', e);
//         }
//         // onIdTokenChanged will handle clearing state
//     }, []);

//     const value = {
//         user,
//         loading,
//         isAuthenticated: !!tokenState,
//         loginWithToken,
//         logout,
//         persistUser,
//     };

//     return (
//         <AuthContext.Provider value={value}>
//             {children}
//         </AuthContext.Provider>
//     );
// }