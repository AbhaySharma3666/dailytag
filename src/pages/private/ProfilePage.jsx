// src/pages/ProfilePage.jsx
import { useState } from "react";
import Profileform from "../../components/profile/Profileform";
import EditProfile from "../../components/profile/EditProfileForm";
import { useAuth } from "../../context/AuthProvider";


export default function ProfilePage() {
    const { profile, loading, profileLoading, refreshProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    if (loading || profileLoading) {
        return (
            <div className="flex justify-center">
                <section
                    className="w-full lg:max-w-200 mx-auto transition-opacity duration-300 opacity-100"
                >
                    {/* PAGE HEADER */}
                    <div className="mb-3 md:mb-4 px-2 space-y-2">
                        <div className="flex items-center gap-3">
                            {/* Accent indicator */}
                            <div className="h-6 w-1 bg-primary-500 rounded-full" />

                            {/* Title */}
                            <h1 className="text-lg md:text-xl font-medium text-text leading-snug">
                                My Profile
                            </h1>

                            {/* Action */}
                            {!isEditing && (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="ml-auto mr-2 gap-2 text-sm font-medium text-primary-500 hover:text-primary-600 transition-all duration-100"
                                >
                                    Edit
                                </button>
                            )}
                        </div>

                        {/* Subtitle */}
                        <p className="text-xs text-muted ml-3 hidden md:block max-w-md">
                            Manage your personal information and preferences
                        </p>

                        {/* Divider */}
                        <div className="border-b border-borderc mt-3" />
                    </div>

                    {/* BODY ANCHOR (optional but recommended) */}
                    <div className="h-screen p-6 text-center text-muted"> Loading profile… </div>
                </section>
            </div>
        );
    }

    return (

        <>
            <div className="flex justify-center">
                {/* Main Content */}
                <section className="w-full lg:max-w-200 pt-4 pb-16">
                    {/* PAGE HEADER */}
                    {/* ================= PAGE HEADER ================= */}
                    <div className="mb-3 md:mb-4 px-2 space-y-2">
                        <div className="flex items-center gap-3">
                            {/* Accent indicator */}
                            <div className="h-6 w-1 bg-primary-500 rounded-full" />

                            {/* Title */}
                            <h1 className="text-lg md:text-xl font-medium text-text leading-snug">
                                My Profile
                            </h1>

                            {/* Action */}
                            {!isEditing && (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="ml-auto mr-2 gap-2 text-sm font-medium text-primary-500 hover:text-primary-600 hover:underline active:scale-95 transition-all duration-100"
                                >
                                    Edit
                                </button>
                            )}
                        </div>

                        {/* Subtitle */}
                        <p className="text-xs text-muted ml-3 hidden md:block max-w-md">
                            Manage your personal information and preferences
                        </p>

                        {/* Divider */}
                        <div className="border-b border-borderc mt-3" />
                    </div>


                    {/* VIEW MODE */}
                    {!isEditing && (
                        <Profileform
                            profile={profile}
                            onEdit={() => setIsEditing(true)}
                        />
                    )}

                    {/* EDIT MODE */}
                    {isEditing && (
                        <EditProfile
                            onBack={() => {
                                setIsEditing(false);
                            }}
                        />
                    )}
                </section>
            </div>
        </>
    );
}
