// src/components/upload/UploadPostForm.jsx
import { useState, useRef } from "react";
import useCreateTask from "../../hooks/useuploadpost";
import TaskLocationSelect from "./TaskLocationSelect";


const CATEGORY_OPTIONS = [
    "Cleaning",
    "Pickup & Delivery",
    "Handyman",
    "Shopping",
    "Moving",
    "Other",
];

export default function UploadPostForm({ onSuccess }) {
    // const { location } = useLocation();
    const { loading, error, submit } = useCreateTask();
    const fileRef = useRef(null);

    const [selectedLocation, setSelectedLocation] = useState(null);

    const [form, setForm] = useState({
        title: "",
        description: "",
        amount: "",
        currency: "INR",
        category: "Other",
        deadline: "",
        tagsText: "",
        files: [],
    });

    const onChange = (e) =>
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedLocation) {
            alert("Please select task location");
            return;
        }

        const payload = {
            ...form,
            amount: Number(form.amount),
            tags: form.tagsText
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),

            lat: selectedLocation.lat,
            long: selectedLocation.long,
            city: selectedLocation.city,
            state: selectedLocation.state,
            country: selectedLocation.country,
            pincode: selectedLocation.pincode,
            fullAddress: selectedLocation.fullAddress,
        };

        const res = await submit(payload);
        if (res?.ok) onSuccess?.();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <input
                name="title"
                value={form.title}
                onChange={onChange}
                placeholder="Task title"
                className="w-full border border-borderc rounded-lg p-2 bg-page"
                required
            />

            <textarea
                name="description"
                value={form.description}
                onChange={onChange}
                placeholder="Describe the task"
                rows={4}
                className="w-full border border-borderc rounded-lg p-2 bg-page"
                required
            />

            <select
                name="category"
                value={form.category}
                onChange={onChange}
                className="w-full border border-borderc rounded-lg p-2 bg-page"
            >
                {CATEGORY_OPTIONS.map((c) => (
                    <option key={c}>{c}</option>
                ))}
            </select>

            <input
                type={form.deadline ? "datetime-local" : "text"}
                name="deadline"
                value={form.deadline || ""}
                placeholder="Deadline"
                onFocus={(e) => (e.target.type = "datetime-local")}
                onBlur={(e) => {
                    if (!e.target.value) e.target.type = "text";
                }}
                onChange={onChange}
                className="w-full border border-borderc rounded-lg p-2 bg-page"
            />


            <input
                name="tagsText"
                value={form.tagsText}
                onChange={onChange}
                placeholder="cleaning, urgent, home"
                className="w-full border border-borderc rounded-lg p-2 bg-page"
            />

            <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={onChange}
                placeholder="Amount"
                className="w-full border border-borderc rounded-lg p-2 bg-page"
                required
            />

            {/* Location */}
            <TaskLocationSelect
                value={selectedLocation}
                onChange={setSelectedLocation}
            />

            <button
                disabled={loading}
                className="
                    w-full
                    bg-main-gradient
                    text-white
                    py-2.5
                    rounded-lg
                    font-semibold
                    hover:opacity-95
                    disabled:opacity-60
                    disabled:cursor-not-allowed
                    transition
                "
            >
                {loading ? "Publishing..." : "Publish Task"}
            </button>


            {error && (
                <div className="text-sm text-red-500">
                    {error.message || "Something went wrong"}
                </div>
            )}
        </form>
    );
}
