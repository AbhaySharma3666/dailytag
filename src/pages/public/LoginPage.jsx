import { useNavigate, useLocation } from 'react-router-dom';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth as firebaseAuth } from '../../firebase/firebase';
import { useAuth } from '../../context/AuthProvider';

import dlogo from '../../assets/image/svg.png'

import Google from '../../assets/image/Google.png';
import XL from '../../assets/image/Join/xL.png';
import telegram from '../../assets/image/Join/t.png';
import whatsapp from '../../assets/image/Join/w.png';
import insta from '../../assets/image/Join/i.png';

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { loginWithToken } = useAuth();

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

    return (
        <div className="flex justify-center px-4 py-8">
            <div className="w-full max-w-sm bg-page rounded-card border border-borderc shadow-xl px-6 py-8">

                {/* Brand */}
                <div className="flex flex-col items-center mb-6">
                    {/* Logo */}
                    <img
                        src={dlogo} // replace with your logo path
                        alt="DailyTag"
                        className="w-10 h-10 mb-6"
                    />

                    {/* Heading */}
                    <h1 className="text-2xl font-semibold text-text">
                        Welcome back
                    </h1>

                    {/* Subtext */}
                    <p className="text-sm text-muted mt-1">
                        Stay connected. Learn. Grow.
                    </p>
                </div>


                {/* Primary CTA */}
                <button
                    onClick={handleGoogle}
                    className="w-full h-12 flex items-center justify-center gap-3 rounded-full bg-primary-400 text-white font-medium text-sm hover:bg-primary-500 transition"
                >
                    <img src={Google} alt="Google" className="w-5 h-5" />
                    Continue with Google
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 border-t border-glass" />
                    <span className="text-[10px] text-muted uppercase tracking-widest">
                        Community
                    </span>
                    <div className="flex-1 border-t border-glass" />
                </div>

                {/* Community Links */}
                <div className="space-y-2">
                    <JoinLink
                        logo="insta"
                        label="Join us on Instagram"
                        href="https://www.instagram.com/dailytag.in"
                    />
                    <JoinLink
                        logo="XL"
                        label="Join us on X (twitter)"
                        href="https://x.com"
                    />
                    <JoinLink
                        logo="whatsapp"
                        label="Join us on WhatsApp"
                        href="https://whatsapp.com"
                    />
                    <JoinLink
                        logo="telegram"
                        label="Join us on Telegram"
                        href="https://t.me"
                    />
                </div>


                {/* Footer */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-muted">
                        Don&apos;t have an account?
                    </p>

                    <button
                        className="mt-1 text-sm font-semibold text-text hover:text-accent-500 transition"
                        onClick={() => { navigate("/register") }}
                    >
                        Sign up
                    </button>
                </div>

            </div>
        </div>
    );
}

function JoinLink({ logo, label, href }) {
    const ICONS = {
        insta,
        XL,
        whatsapp,
        telegram,
    };

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full h-12 flex items-center gap-4 px-6 rounded-full border border-button  text-text font-semibold text-sm hover:bg-glass transition"
        >
            <img
                src={ICONS[logo]}
                alt={label}
                className="w-6 h-6 object-contain"
            />

            <span className="flex-1 text-center">
                {label}
            </span>
        </a>
    );
}
