// src/components/public-tasks/TaskSearch.jsx
export default function TaskSearch({ value, onChange }) {
    return (
        <input
            type="search"
            placeholder="Search post, user, tag..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border border-glass rounded-md p-2 text-sm outline-none"
        />
    );
}
