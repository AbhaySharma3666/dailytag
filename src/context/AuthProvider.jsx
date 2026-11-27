import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { auth } from '../firebase/firebase';
import { signOut as fbSignOut, onIdTokenChanged } from 'firebase/auth';
import { authWithFirebase } from '../api/private/auth';
import { fetchMe } from '../api/private/userAccount';

const AUTH_TOKEN_KEY = 'firebaseToken';
const AUTH_USER_KEY = 'authUser';

export const AuthContext = createContext(null);

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const raw = localStorage.getItem(AUTH_USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    });

    const [loading, setLoading] = useState(true);

    const [tokenState, setTokenState] = useState(() =>
        localStorage.getItem(AUTH_TOKEN_KEY)
    );

    // ✅ NEW: Profile state
    const [profile, setProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);

    // Persist user locally
    const persistUser = useCallback((u) => {
        setUser(u);
        try {
            if (u) localStorage.setItem(AUTH_USER_KEY, JSON.stringify(u));
            else localStorage.removeItem(AUTH_USER_KEY);
        } catch { }
    }, []);

    // Persist token locally
    const setToken = useCallback((token) => {
        try {
            if (token) {
                localStorage.setItem(AUTH_TOKEN_KEY, token);
                setTokenState(token);
            } else {
                localStorage.removeItem(AUTH_TOKEN_KEY);
                setTokenState(null);
            }
        } catch { }
    }, []);

    /**
     * ✅ NEW: Global Profile Loader
     * Single source of truth for /users/me
     */
    const fetchProfile = useCallback(async () => {
        try {
            setProfileLoading(true);

            const res = await fetchMe();
            const data = res?.data || res;

            const flat = {
                ...data,
                city: data?.location?.city || "",
                state: data?.location?.state || "",
                country: data?.location?.country || "",
                pincode: data?.location?.pincode || "",
                fullAddress: data?.location?.fullAddress || "",
                lat: data?.location?.coordinates?.[1] ?? "",
                long: data?.location?.coordinates?.[0] ?? "",
            };

            setProfile(flat);
            return flat;

        } catch (err) {
            console.error("Profile fetch failed:", err);
        } finally {
            setProfileLoading(false);
        }
    }, []);

    /**
     * Backend sync (NON-BLOCKING)
     */
    const syncWithBackend = useCallback(async (idToken, firebaseUser) => {
        if (!idToken) return;

        try {
            const body = {
                fullName: firebaseUser?.displayName,
                phone: firebaseUser?.phoneNumber || undefined,
            };

            const res = await authWithFirebase(body);

            if (res?.data) {
                const backendUser = res.data.user || res.data;
                if (backendUser) {
                    persistUser({
                        ...firebaseUser,
                        ...backendUser,
                    });
                }
            }
        } catch (err) {
            console.error('Backend sync failed:', err);
        }
    }, [persistUser]);

    /**
     * Firebase Auth Listener
     */
    useEffect(() => {
        const unsub = onIdTokenChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    const idToken = await firebaseUser.getIdToken();

                    // ✅ Set token & user immediately
                    setToken(idToken);
                    persistUser(firebaseUser);

                    // ✅ Stop auth loader
                    setLoading(false);

                    // ✅ NEW: Fetch profile ONCE after login
                    await fetchProfile();

                    // Backend sync (non-blocking)
                    if (!user?.id) {
                        syncWithBackend(idToken, firebaseUser);
                    }

                } catch (e) {
                    console.error('Token fetch failed:', e);
                    setLoading(false);
                }
            } else {
                // ✅ Logged out
                setToken(null);
                persistUser(null);

                // ✅ IMPORTANT (Step 5): Clear profile on logout
                setProfile(null);

                setLoading(false);
            }
        });

        return () => unsub();
    }, [persistUser, setToken, syncWithBackend, fetchProfile]);

    /**
     * Manual login (if needed)
     */
    const loginWithToken = useCallback(async (idToken, firebaseUser) => {
        setToken(idToken);
        persistUser(firebaseUser);
        setLoading(false);

        // ✅ Also fetch profile here
        await fetchProfile();

        // Background sync
        syncWithBackend(idToken, firebaseUser);
    }, [persistUser, setToken, syncWithBackend, fetchProfile]);

    /**
     * Logout
     */
    const logout = useCallback(async () => {
        try {
            await fbSignOut(auth);
        } catch (e) {
            console.warn('Firebase signOut failed', e);
        }
        // onIdTokenChanged handles cleanup
    }, []);

    /**
     * ✅ NEW: Local profile updater (no refetch needed after PATCH)
     */
    const updateProfileInContext = useCallback((updatedData) => {
        setProfile((prev) => ({
            ...prev,
            ...updatedData,
        }));
    }, []);

    const value = {
        user,
        profile,
        profileLoading,
        loading,
        isAuthenticated: !!tokenState,
        loginWithToken,
        logout,
        persistUser,
        refreshProfile: fetchProfile,
        updateProfileInContext,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}