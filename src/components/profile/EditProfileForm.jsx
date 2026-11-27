// src/components/profile/EditProfileForm.jsx
// import { useEffect, useState } from "react";
// import useUserProfile from "../../hooks/useUserProfile";

// export default function EditProfile({ onBack }) {
//     const { profile, loading, updating, update } = useUserProfile();
//     const [form, setForm] = useState({});

//     const [avatarFile, setAvatarFile] = useState(null);
//     const [preview, setPreview] = useState(null);

//     useEffect(() => {
//         if (!avatarFile) return;

//         const objectUrl = URL.createObjectURL(avatarFile);
//         setPreview(objectUrl);

//         return () => URL.revokeObjectURL(objectUrl);
//     }, [avatarFile]);

//     useEffect(() => {
//         if (!profile) return null;

//         setForm({
//             fullName: profile.fullName || "",
//             occupation: profile.occupation || "",
//             bio: profile.bio || "",
//             phone: profile.phone || "",
//             city: profile.city || "",
//             state: profile.state || "",
//             country: profile.country || "",
//             pincode: profile.pincode || "",
//             fullAddress: profile.fullAddress || "",
//             lat: profile.lat || "",
//             long: profile.long || "",
//         });
//     }, [profile]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setForm((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleSave = async (e) => {
//         e.preventDefault();

//         try {
//             await update({
//                 fullName: form.fullName,
//                 occupation: form.occupation,
//                 bio: form.bio,
//                 phone: form.phone,
//                 city: form.city,
//                 state: form.state,
//                 country: form.country,
//                 pincode: form.pincode,
//                 fullAddress: form.fullAddress,
//                 lat: form.lat,
//                 long: form.long,
//                 avatar: avatarFile,
//             });

//             onBack && onBack();
//         } catch (err) {
//             console.error("Update error:", err);
//         }
//     };

//     // if (loading) {
//     //     return <div className="h-screen p-6 text-center text-muted"> Loading profile… </div>
//     // }

//     return (
//         <form
//             onSubmit={handleSave}
//             className="
//                 w-full mx-auto
//                 bg-page shadow-lg
//                 p-6 mb-18 sm:mb-0
//                 rounded-card
//                 border border-borderc
//                 space-y-6
//             "
//         >
//             {/* ================= HEADER ================= */}
//             <div className="pb-3 border-b border-borderc">
//                 <h2 className="text-xl font-semibold text-text">
//                     Edit Profile
//                 </h2>
//                 <p className="text-xs text-muted mt-1">
//                     Update your personal and location details
//                 </p>
//             </div>

//             {/* ================= AVATAR ================= */}
//             <section className="flex flex-col items-center gap-3">
//                 <div className="w-24 h-24 rounded-full overflow-hidden border border-borderc bg-surface flex items-center justify-center">
//                     {preview ? (
//                         <img
//                             src={preview}
//                             alt="preview"
//                             className="w-full h-full object-cover"
//                         />
//                     ) : profile?.avatar ? (
//                         <img
//                             src={profile.avatar}
//                             alt="avatar"
//                             className="w-full h-full object-cover"
//                         />
//                     ) : (
//                         <span className="text-lg font-semibold text-primary-500">
//                             {profile?.fullName
//                                 ? profile.fullName
//                                     .split(" ")
//                                     .map((n) => n[0])
//                                     .slice(0, 2)
//                                     .join("")
//                                 : "NA"}
//                         </span>
//                     )}
//                 </div>

//                 <label className="text-xs text-primary-500 cursor-pointer hover:underline">
//                     Change Avatar
//                     <input
//                         type="file"
//                         accept="image/*"
//                         hidden
//                         onChange={(e) =>
//                             setAvatarFile(e.target.files?.[0] || null)
//                         }
//                     />
//                 </label>
//             </section>

//             {/* ================= BASIC INFO ================= */}
//             <section className="space-y-4">
//                 {[
//                     ["fullName", "Full Name"],
//                     ["occupation", "Occupation"],
//                     ["phone", "Phone"],
//                 ].map(([key, label]) => (
//                     <Field
//                         key={key}
//                         name={key}
//                         label={label}
//                         value={form[key]}
//                         onChange={handleChange}
//                     />
//                 ))}

//                 {/* Bio */}
//                 <div>
//                     <label className="text-xs font-medium text-muted">
//                         Bio
//                     </label>
//                     <textarea
//                         name="bio"
//                         rows={3}
//                         value={form.bio || ""}
//                         onChange={handleChange}
//                         className="
//                             w-full mt-1
//                             border border-borderc
//                             rounded-card
//                             p-2
//                             bg-surface
//                             text-sm text-text
//                             resize-none
//                         "
//                     />
//                 </div>
//             </section>

//             {/* ================= LOCATION ================= */}
//             <section className="space-y-4">
//                 <p className="text-sm font-medium text-text">
//                     Location
//                 </p>

//                 <div className="grid grid-cols-2 gap-4">
//                     {["city", "state"].map((key) => (
//                         <Field
//                             key={key}
//                             name={key}
//                             label={key}
//                             value={form[key]}
//                             onChange={handleChange}
//                         />
//                     ))}
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                     {["country", "pincode"].map((key) => (
//                         <Field
//                             key={key}
//                             name={key}
//                             label={key}
//                             value={form[key]}
//                             onChange={handleChange}
//                         />
//                     ))}
//                 </div>

//                 <div>
//                     <label className="text-xs font-medium text-muted">
//                         Full Address
//                     </label>
//                     <textarea
//                         name="fullAddress"
//                         rows={2}
//                         value={form.fullAddress || ""}
//                         onChange={handleChange}
//                         className="
//                             w-full mt-1
//                             border border-borderc
//                             rounded-card
//                             p-2
//                             bg-surface
//                             text-sm text-text
//                             resize-none
//                         "
//                     />
//                 </div>
//             </section>

//             {/* ================= COORDINATES ================= */}
//             <section className="space-y-3">
//                 <p className="text-sm font-medium text-text">
//                     Coordinates
//                 </p>

//                 <div className="grid grid-cols-2 gap-4">
//                     {["lat", "long"].map((key) => (
//                         <Field
//                             key={key}
//                             name={key}
//                             label={key.toUpperCase()}
//                             value={form[key]}
//                             onChange={handleChange}
//                         />
//                     ))}
//                 </div>
//             </section>

//             {/* ================= ACTIONS ================= */}
//             <div className="
//                 pt-4
//                 border-t border-borderc
//                 flex gap-3
//                 justify-end
//             ">
//                 {onBack && (
//                     <button
//                         type="button"
//                         onClick={onBack}
//                         className="
//                             px-4 py-2
//                             text-sm
//                             bg-glass
//                             text-text
//                             rounded-card
//                             hover:opacity-80
//                         "
//                     >
//                         Cancel
//                     </button>
//                 )}

//                 <button
//                     type="submit"
//                     disabled={updating}
//                     className="
//                         px-4 py-2
//                         text-sm
//                         bg-primary-500
//                         text-white
//                         rounded-card
//                         hover:bg-primary-600
//                         transition
//                         disabled:opacity-60
//                     "
//                 >
//                     {updating ? "Saving…" : "Save Changes"}
//                 </button>
//             </div>
//         </form>

//     );
// }


// function Field({ name, label, value, onChange }) {
//     return (
//         <div>
//             <label className="text-xs font-medium text-muted capitalize">
//                 {label}
//             </label>
//             <input
//                 name={name}
//                 value={value || ""}
//                 onChange={onChange}
//                 className="
//                     w-full mt-1
//                     border border-borderc
//                     rounded-card
//                     p-2
//                     bg-surface
//                     text-sm text-text
//                 "
//             />
//         </div>
//     );
// }


import { useEffect, useState } from "react";
import useUserProfile from "../../hooks/useUserProfile";
import AvatarCropModal from "./AvatarCropModal";
import { Camera } from "lucide-react";

export default function EditProfile({ onBack }) {
    const { profile, updating, update } = useUserProfile();

    const [form, setForm] = useState({});
    const [avatarFile, setAvatarFile] = useState(null);
    const [rawImage, setRawImage] = useState(null);
    const [showCrop, setShowCrop] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [avatarPreview, setAvatarPreview] = useState(null);

    /* ================= LOAD PROFILE ================= */

    useEffect(() => {
        if (!profile) return;

        setForm({
            fullName: profile.fullName || "",
            occupation: profile.occupation || "",
            bio: profile.bio || "",
            phone: profile.phone || "",
            city: profile.city || "",
            state: profile.state || "",
            country: profile.country || "",
            pincode: profile.pincode || "",
            fullAddress: profile.fullAddress || "",
            lat: profile.lat || "",
            long: profile.long || "",
        });
    }, [profile]);

    useEffect(() => {
        return () => {
            if (avatarPreview) {
                URL.revokeObjectURL(avatarPreview);
            }
        };
    }, [avatarPreview]);

    /* ================= INPUT CHANGE ================= */

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    /* ================= IMAGE SELECT ================= */

    const handleImageSelect = (file) => {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            setRawImage(reader.result);
            setShowCrop(true);
        };
        reader.readAsDataURL(file);
    };

    /* ================= SAVE ================= */

    const handleSave = async (e) => {
        e.preventDefault();

        try {
            await update(
                {
                    ...form,
                    avatar: avatarFile || undefined,
                },
                (progress) => setUploadProgress(progress)
            );

            setAvatarPreview(null);
            setUploadProgress(0);
            onBack && onBack();
        } catch (err) {
            console.error("Update failed:", err);
            setUploadProgress(0);
        }
    };

    if (!profile) return null;

    const initials = profile.fullName
        ? profile.fullName
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")
        : "NA";

    return (
        <>
            <form
                onSubmit={handleSave}
                className="
                    w-full mx-auto
                    bg-page shadow-lg
                    p-6 mb-18 sm:mb-0
                    rounded-card
                    border border-borderc
                    space-y-6
                "
            >
                {/* ================= HEADER ================= */}
                <div className="pb-3 border-b border-borderc">
                    <h2 className="text-xl font-semibold text-text">
                        Edit Profile
                    </h2>
                    <p className="text-xs text-muted mt-1">
                        Update your personal and location details
                    </p>
                </div>

                {/* ================= AVATAR ================= */}
                <section className="flex flex-col items-center gap-3">
                    <div className="relative w-28 h-28 rounded-full overflow-hidden border border-borderc bg-surface">
                        {avatarPreview ? (
                            <img
                                src={avatarPreview}
                                alt="avatar"
                                className="w-full h-full object-cover"
                            />
                        ) : profile.avatar ? (
                            <img
                                src={profile.avatar}
                                alt="avatar"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="flex items-center justify-center w-full h-full text-primary-500 font-semibold text-lg">
                                {initials}
                            </div>
                        )}

                        <label className="
                            absolute inset-0
                            bg-black/40
                            opacity-0 hover:opacity-100
                            transition
                            flex flex-col items-center justify-center
                            text-white text-xs
                            cursor-pointer
                        ">
                            <Camera size={18} />
                            Change
                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) =>
                                    handleImageSelect(
                                        e.target.files?.[0]
                                    )
                                }
                            />
                        </label>

                        {uploadProgress > 0 && uploadProgress < 100 && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                <span className="text-white text-sm font-medium">
                                    {uploadProgress}%
                                </span>
                            </div>
                        )}
                    </div>
                </section>



                {/* ================= BASIC INFO ================= */}
                <section className="space-y-4">
                    {["fullName", "occupation", "phone"].map((key) => (
                        <Field
                            key={key}
                            name={key}
                            label={key}
                            value={form[key]}
                            onChange={handleChange}
                        />
                    ))}

                    <Textarea
                        name="bio"
                        label="Bio"
                        value={form.bio}
                        onChange={handleChange}
                    />
                </section>

                {/* ================= LOCATION ================= */}
                <section className="space-y-4">
                    <p className="text-sm font-medium text-text">
                        Location
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                        {["city", "state"].map((key) => (
                            <Field
                                key={key}
                                name={key}
                                label={key}
                                value={form[key]}
                                onChange={handleChange}
                            />
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {["country", "pincode"].map((key) => (
                            <Field
                                key={key}
                                name={key}
                                label={key}
                                value={form[key]}
                                onChange={handleChange}
                            />
                        ))}
                    </div>

                    <Textarea
                        name="fullAddress"
                        label="Full Address"
                        value={form.fullAddress}
                        onChange={handleChange}
                    />
                </section>

                {/* ================= COORDINATES ================= */}
                <section className="grid grid-cols-2 gap-4">
                    {["lat", "long"].map((key) => (
                        <Field
                            key={key}
                            name={key}
                            label={key.toUpperCase()}
                            value={form[key]}
                            onChange={handleChange}
                        />
                    ))}
                </section>

                {/* ================= ACTIONS ================= */}
                <div className="pt-4 border-t border-borderc flex gap-3 justify-end">
                    {onBack && (
                        <button
                            type="button"
                            onClick={onBack}
                            className="px-4 py-2 text-sm bg-glass text-text rounded-card hover:opacity-80"
                        >
                            Cancel
                        </button>
                    )}

                    <button
                        type="submit"
                        disabled={updating}
                        className="
                            px-4 py-2 text-sm
                            bg-primary-500 text-white
                            rounded-card
                            hover:bg-primary-600
                            transition
                            disabled:opacity-60
                        "
                    >
                        {updating ? "Saving…" : "Save Changes"}
                    </button>
                </div>
            </form>

            {/* ================= CROP MODAL ================= */}
            {showCrop && (
                <AvatarCropModal
                    image={rawImage}
                    onClose={() => setShowCrop(false)}
                    onComplete={(croppedFile) => {
                        setAvatarFile(croppedFile);

                        // 🔥 CREATE LOCAL PREVIEW URL
                        const previewURL = URL.createObjectURL(croppedFile);
                        setAvatarPreview(previewURL);

                        setShowCrop(false);
                    }}
                />
            )}
        </>
    );
}

/* ================= SMALL COMPONENTS ================= */

function Field({ name, label, value, onChange }) {
    return (
        <div>
            <label className="text-xs font-medium text-muted capitalize">
                {label}
            </label>
            <input
                name={name}
                value={value || ""}
                onChange={onChange}
                className="
                    w-full mt-1
                    border border-borderc
                    rounded-card
                    p-2
                    bg-surface
                    text-sm text-text
                "
            />
        </div>
    );
}

function Textarea({ name, label, value, onChange }) {
    return (
        <div>
            <label className="text-xs font-medium text-muted">
                {label}
            </label>
            <textarea
                name={name}
                rows={3}
                value={value || ""}
                onChange={onChange}
                className="
                    w-full mt-1
                    border border-borderc
                    rounded-card
                    p-2
                    bg-surface
                    text-sm text-text
                    resize-none
                "
            />
        </div>
    );
}