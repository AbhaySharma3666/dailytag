import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth as firebaseAuth } from '../../firebase/firebase';
import { useMutation } from '@tanstack/react-query';
import { authWithFirebase } from '../../api/private/auth';
import { useAuth } from '../../context/AuthProvider';
import Google from "../../assets/image/Google.png";
import logo from '../../assets/image/svg.png'


export default function RegisterPage() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const { loginWithToken } = useAuth();

    const loginMut = useMutation({
        mutationFn: ({ idToken, profile }) => authWithFirebase(profile).then((r) => ({ idToken, res: r })),
    });


    const handleGoogle = async () => {
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(firebaseAuth, provider);
            const user = result.user;
            const idToken = await user.getIdToken();

            await loginWithToken(idToken, user);

            const from = location.state?.from?.pathname || '/';
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Google sign-in failed', err);
            alert('Login failed');
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();

        // Validation placeholder (keep minimal)
        if (!name || !phone) {
            alert("Please fill all fields");
            return;
        }

        // Later: attach this data to Firebase / backend
        console.log({ name, phone });

        navigate("/login");
    };

    return (

        <>
            <div className="flex justify-center p-8">
                <div className="w-full max-w-lg bg-page rounded-card border border-borderc shadow-xl py-6 px-8">

                    {/* Header */}
                    <div className="text-center mb-6">
                        {/* Logo */}
                        <img
                            src={logo}
                            alt="DailyTag"
                            className="w-10 h-10 mx-auto mb-4 "
                        />
                        <h1 className="text-2xl font-semibold text-text">
                            Create your account
                        </h1>
                        <p className="text-sm text-muted mt-1">
                            Sign up to start your dail tasks
                        </p>
                    </div>


                    {/* Google Sign In */}
                    <button
                        onClick={handleGoogle}
                        className="w-full flex items-center justify-center gap-3 border border-button rounded-full py-3 text-text hover:bg-glass transition"
                    >
                        <img
                            src={Google}
                            alt="Google"
                            className="h-6 w-6"
                        />
                        <span className="font-medium">Continue with Google</span>
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6">
                        <div className="flex-1 border-t border-glass" />
                        <span className="text-xs text-muted">OR</span>
                        <div className="flex-1 border-t border-glass" />
                    </div>

                    {/* Register Form */}
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div>
                            <label className="block text-sm text-muted mb-1">
                                Full name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Full Name"
                                className="w-full rounded-xl border border-borderc bg-surface px-4 py-2 text-text focus:outline-none focus:border-primary-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-muted mb-1">
                                Phone number
                            </label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Phone No."
                                className="w-full rounded-xl border border-borderc bg-surface px-4 py-2 text-text focus:outline-none focus:border-primary-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-main-gradient text-white rounded-full py-3 font-medium hover:opacity-95 transition"
                        >
                            Continue
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-xs text-muted text-center mt-4 pb-4">
                        Already have an account?{" "}
                        <button
                            onClick={() => navigate("/login")}
                            className="text-primary-500 hover:underline font-medium"
                        >
                            Log in
                        </button>
                    </p>
                </div>
            </div>
        </>
    );
}
