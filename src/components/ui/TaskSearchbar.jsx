// Search bar in main in loggrd in user 

export default function TaskSearchBar({ value, onChange }) {
    return (
        <div className="grow ">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search your Dailytag"
                className="w-full shadow-none focus:shadow-md sm:shadow-md sm:focus:shadow-lg text-sm py-2 px-3 sm:px-4 sm:py-2.5 sm:text-md rounded-card border border-borderc bg-page text-text placeholder:text-muted outline-none transition duration-200"
            />
        </div>
    );
}
