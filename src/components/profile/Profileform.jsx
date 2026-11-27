import { Mail, Phone, MapPin, Wallet, Star, User, ShieldCheck, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase/firebase";

export default function Profileform({ profile }) {
    const navigate = useNavigate();

    if (!profile) {
        return (
            <div className="h-screen p-6 text-center text-muted">
                Profile not found
            </div>
        );
    }

    const initials = profile.fullName
        ? profile.fullName
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")
        : "NA";

    const logout = () => {
        auth.signOut();
        navigate('/');
    }

    return (
        <main className="mx-auto space-y-4 mb-18 sm:mb-0">
            {/* ================= HEADER CARD ================= */}
            <section className="bg-page shadow-lg border border-borderc rounded-card overflow-hidden">
                {/* ================= Gradient Banner ================= */}
                <div className="h-20 sm:h-28 bg-main-gradient relative">
                    {/* Avatar */}
                    <div className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-1/2">
                        <div className="
                            w-20 h-20 sm:w-24 sm:h-24
                            rounded-full
                            bg-page
                            border-2 border-glass
                            flex items-center justify-center
                            overflow-hidden
                            shadow-sm
                        ">
                            {profile.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt="avatar"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-lg sm:text-xl font-semibold text-primary-500">
                                    {initials}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* ================= Identity ================= */}
                <div className="pt-10 sm:pt-12 pb-4 sm:pb-6 px-3 sm:px-4 text-center space-y-1.5 sm:space-y-2">
                    {/* Name */}
                    <div className="text-lg sm:text-xl md:text-2xl font-medium sm:font-semibold text-text tracking-tight leading-snug truncate">
                        {profile.fullName || "Unnamed User"}
                    </div>

                    {/* Occupation */}
                    {profile.occupation && (
                        <div className="
                            inline-flex items-center justify-center
                            px-2.5 sm:px-3
                            py-0.5 sm:py-1
                            mx-auto
                            text-xs sm:text-sm
                            font-medium
                            rounded-full
                            bg-primary-500/10
                            text-primary-500
                        ">
                            {profile.occupation}
                        </div>
                    )}

                    {/* Email */}
                    {profile.email && (
                        <div className="text-xs sm:text-sm text-muted truncate">
                            {profile.email}
                        </div>
                    )}
                </div>
            </section>



            {/* ================= STATS ================= */}
            <section className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-3">
                <Stat
                    icon={<Wallet size={16} />}
                    label="Wallet"
                    value={`₹${profile.walletBalance ?? 0}`}
                />
                <Stat
                    icon={<Star size={16} />}
                    label="Rating"
                    value={profile.avgRating || "Coming Soon"}
                />
                <Stat
                    icon={<User size={16} />}
                    label="Role"
                    value={profile.role}
                />
            </section>


            {/* ================= ABOUT ================= */}
            {(profile.bio || profile.occupation) && (
                <section className="bg-page shadow-lg border border-borderc rounded-card p-4 space-y-2">
                    <h3 className="text-sm font-semibold text-text">About</h3>

                    {profile.occupation && (
                        <div className="text-xs text-muted">
                            <span className="font-medium text-text">
                                Occupation:
                            </span>{" "}
                            {profile.occupation}
                        </div>
                    )}

                    {profile.bio && (
                        <p className="text-xs text-muted leading-relaxed">
                            <span className="font-medium text-text">
                                Bio:
                            </span>{" "}
                            {profile.bio}
                        </p>
                    )}
                </section>
            )}

            {/* ================= CONTACT ================= */}
            <section className="bg-page shadow-lg border border-borderc rounded-card p-4 space-y-3">
                <h3 className="text-sm font-semibold text-text">Contact</h3>

                {profile.email && (
                    <Row icon={<Mail size={14} />} value={profile.email} />
                )}

                {profile.phone && (
                    <Row icon={<Phone size={14} />} value={profile.phone} />
                )}

                {profile.city && (
                    <Row
                        icon={<MapPin size={14} />}
                        value={`${profile.city}, ${profile.state}, ${profile.country}`}
                    />
                )}
            </section>

            {/* ================= ACCOUNT STATUS ================= */}
            <section className="bg-page shadow-lg border border-borderc rounded-card p-4 space-y-2">
                <h3 className="text-sm font-semibold text-text">
                    Account Status
                </h3>

                <div className="flex items-center gap-2 text-xs">
                    {profile.isEmailVerified ? (
                        <>
                            <ShieldCheck size={14} className="text-green-500" />
                            <span className="text-muted">
                                Email verified
                            </span>
                        </>
                    ) : (
                        <>
                            <ShieldAlert size={14} className="text-yellow-500" />
                            <span className="text-muted">
                                Email not verified
                            </span>
                        </>
                    )}
                </div>

                <div className="text-xs text-muted">
                    Role:{" "}
                    <span className="font-medium text-text">
                        {profile.role}
                    </span>
                </div>
            </section>

            {/* ================= LOGOUT ================= */}
            <section>
                <div className="flex items-center justify-center">
                    <button
                        onClick={logout}
                        className="px-4 py-2 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition">
                        Logout
                    </button>
                </div>
            </section>
        </main>
    );
}

/* ================= SUB COMPONENTS ================= */

function Stat({ icon, label, value }) {
    return (
        <div className="bg-page shadow-lg border border-borderc rounded-card p-4 text-center flex flex-col items-center gap-1 hover:shadow-xl transition-shadow">
            <div className="text-primary-500 text-lg">{icon}</div>
            <div className="text-[12px] text-muted">{label}</div>
            <div className="text-sm sm:text-base font-semibold text-text truncate">{value}</div>
        </div>
    );
}

function Row({ icon, value }) {
    return (
        <div className="flex items-center gap-2 text-xs text-muted">
            <span className="text-primary-500 shrink-0">{icon}</span>
            <span className="truncate">{value}</span>
        </div>
    );
}