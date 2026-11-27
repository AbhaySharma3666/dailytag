import { useState, useRef } from 'react';
import useCreateTask from '../../../hooks/useuploadpost';
import useLocation from '../../../hooks/useLocation';
import { MapPin } from 'lucide-react';

// Can be Romove completely

export default function UploadPost() {
    const { location } = useLocation();
    const { loading, error, submit } = useCreateTask();
    const fileInputRef = useRef(null);

    const [form, setForm] = useState({
        title: '',
        description: '',
        amount: '',
        currency: 'INR',
        category: 'Other',
        deadline: '',
        tagsText: '',
        files: [],
    });

    const CATEGORY_OPTIONS = [
        'Cleaning',
        'Pickup & Delivery',
        'Handyman',
        'Shopping',
        'Moving',
        'Other',
    ];


    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
    };

    const handleFiles = (e) => {
        setForm((p) => ({ ...p, files: Array.from(e.target.files || []) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...form,
            amount: Number(form.amount),
            // 👇 THIS LINE
            tags: form.tagsText
                .split(',')
                .map(t => t.trim())
                .filter(Boolean),

            // 📍 AUTO LOCATION SNAPSHOT
            lat: location.lat,
            long: location.long,
            city: location.city,
            state: location.state,
            country: location.country,
            pincode: location.pincode,
            fullAddress: location.fullAddress,
        };

       
        const res = await submit(payload);
        if (res.ok) {
            alert('Task created successfully');
            setForm({
                title: '',
                description: '',
                amount: '',
                currency: 'INR',
                category: 'Other',
                deadline: '',
                tagsText: '',
                files: [],
            });
            if (fileInputRef.current) fileInputRef.current.value = null;
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-4">
            <form onSubmit={handleSubmit} className="bg-page rounded-xl p-6 space-y-6">

                {/* Title */}
                <input
                    name="title"
                    value={form.title}
                    onChange={onChange}
                    placeholder="Task title"
                    className="w-full border p-2 rounded-lg"
                    required
                />

                {/* Description */}
                <textarea
                    name="description"
                    value={form.description}
                    onChange={onChange}
                    placeholder="Describe the task"
                    className="w-full border p-2 rounded-lg"
                    rows={4}
                    required
                />

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select
                        name="category"
                        value={form.category}
                        onChange={onChange}
                        className="w-full border p-2 rounded-lg bg-page"
                    >
                        {CATEGORY_OPTIONS.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Deadline */}
                <div>
                    <label className="block text-sm font-medium mb-1">Deadline (optional)</label>
                    <input
                        type="datetime-local"
                        name="deadline"
                        value={form.deadline}
                        onChange={onChange}
                        className="w-full border p-2 rounded-lg"
                    />
                </div>

                {/* Tags */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Tags <span className="text-xs text-muted">(comma separated)</span>
                    </label>
                    <input
                        name="tagsText"
                        value={form.tagsText}
                        onChange={onChange}
                        placeholder="cleaning, urgent, home"
                        className="w-full border p-2 rounded-lg"
                    />
                </div>




                {/* Amount */}
                <input
                    name="amount"
                    type="number"
                    value={form.amount}
                    onChange={onChange}
                    placeholder="Amount"
                    className="w-full border p-2 rounded-lg"
                    required
                />

                {/* 📍 Location (READ ONLY) */}
                <div className="border rounded-lg p-4 bg-surface">
                    <div className="flex items-start gap-2">
                        <MapPin size={18} className="text-primary-500 mt-1" />
                        <div>
                            <div className="text-sm font-medium">Task Location</div>
                            <div className="text-sm text-muted">
                                {location.fullAddress}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Media */}
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFiles}
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-primary-500 text-white px-4 py-2 rounded-lg"
                >
                    {loading ? 'Publishing...' : 'Publish Task'}
                </button>

                {error && (
                    <div className="text-red-600 text-sm">
                        {error?.message || JSON.stringify(error)}
                    </div>
                )}
            </form>
        </div>
    );
}
